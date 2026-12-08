import api from './axios.js'

export const fetchProducts = () => api.get('/products')
export const fetchProduct = (id) => api.get(`/products/${id}`)
export const fetchCategories = () => api.get('/categories')
