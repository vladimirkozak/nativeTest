import { request } from "../../../shared/api/client";

export const cartApi = {
  getProducts: async () => request('/cart', { auth: true }),
  addToCart: async (id: string) => request('/cart/items',  {
    method: 'POST',
    body: { productId: id, quantity: 1 },
    auth: true,
  }),
};
