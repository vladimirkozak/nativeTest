import { createContext, useContext, useEffect, useRef } from "react"
import { useAuth } from "./AuthContext";
import { loadTokens } from "../tokenStorage";

interface SocketContextValue {
  subscribe: (listener: (data: any) => void) => () => void;
  send: (payload: unknown) => void;
}

const SocketContext = createContext<SocketContextValue | null>(null);

export const SocketProvider = ({ children }) => {
  const wsRef = useRef<WebSocket | null>(null);
  const listenersRef = useRef(new Set<(data) => void>());
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    const load = async () => {
      if (isLoggedIn) {
        const tokens = await loadTokens();
        const ws = new WebSocket(`ws://localhost:3000/?token=${tokens.accessToken}`);
        wsRef.current = ws;
        ws.onopen = () => {
          console.log('success');
        }
  
        ws.onmessage = (event) => {
          const data = JSON.parse(event.data);
          listenersRef.current.forEach((listener) => listener(data));
          console.log(event.data);
          // console.log('📩 Ответ сервера:', JSON.parse(event.data));
        };
    
        ws.onerror = (error) => {
          console.log('onerror', error);
        }
    
        ws.onclose = (event) => {
          console.log('event', event);
        }
      } else {
        wsRef.current?.close();
        wsRef.current = null;
      }
    }

    load();
  }, [isLoggedIn]);

  const subscribe = (listener) => {
    listenersRef.current.add(listener);

    return () => {
      listenersRef.current.delete(listener);
    }
  }

  const send = (payload) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(payload));
    }
  }

  const value = {
    subscribe,
    send,
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  const ctx = useContext(SocketContext);

  if (!ctx) {
    throw new Error('useSocket must be used inside SocketProvider');
  }

  return ctx;
}
