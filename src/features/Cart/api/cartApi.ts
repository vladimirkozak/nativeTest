import { request } from "../../../shared/api/client";

export const cartApi = {
  getProducts: () => request('/cart', { auth: true }),
  addToCart: (id: string) => request('/cart/items',  {
    method: 'POST',
    body: { productId: id, quantity: 1 },
    auth: true,
  }),
};
