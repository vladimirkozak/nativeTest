import { request } from "../../../shared/api/client";

export const catalogApi = {
    getProducts: (params?) => request('/products', { params: {category: params} }),
    getCategiries: () => request('/categories'),
}
