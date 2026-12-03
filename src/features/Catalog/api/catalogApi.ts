import { request } from "../../../shared/api/client";

export const catalogApi = {
    getProducts: async (params?) => request('/products', { params: {category: params} }),
    getCategiries: async () => request('/categories'),
}
