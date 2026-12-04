import { request } from "../../../shared/api/client";

export const orderApi = {
  getOrders: () => request('/orders', { auth: true }),
};
