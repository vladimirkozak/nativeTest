import { clearTokens, loadTokens, saveTokens, Tokens } from "../../features/auth/tokenStorage";
import { buildQuery, QueryParams } from "./buildQuery";

const BASE_URL = 'http://localhost:3000';

type RequestOptions = {
  method?: string,
  params?: QueryParams,
  body?: unknown,
  auth?: boolean,
};

async function refreshTokens(tokens: Tokens): Promise<string | null> {
  if (!tokens) {
    return null;
  }

  const res = await fetch(`${BASE_URL}/auth/refresh`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ refreshToken: tokens.refreshToken }),
  });

  if (res.status === 401) {
    await clearTokens();
    return null;
  }

  if (!res.ok) {
    console.log('refresh не обновлен');
    return null;
  }

  const data: Tokens = await res.json();
  await saveTokens(data);
  return data.accessToken;
}

export const request = async (
  path: string,
  { method = 'GET', params, body, auth }: RequestOptions = {}
) => {

  const send = async (accessToken?: string) => {
    return fetch(`${BASE_URL}${path}${buildQuery(params)}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      },
      body: body ? JSON.stringify(body) : undefined
    });
  };

  const initialToken = auth ? await loadTokens() : undefined;

  try {
    let res = await send(initialToken?.accessToken);

    if (res.status === 401 && auth) {
      console.log('просроченный токен');
      const newAccessToken = await refreshTokens(initialToken);

      if (newAccessToken) {
        res = await send(newAccessToken);
      }
    }

    if (!res.ok) {
      throw new Error(`request error: ${res.status}`);
    }

    const data = await res.json();
    return data;
  } catch (err) {
    throw new Error(err);
  }
};
