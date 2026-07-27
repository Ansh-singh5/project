import axios from "axios"

const api = "http://localhost:5000/api/products"
const categoryApi = "http://localhost:5000/api/categories"

export const getProducts = (search = "", category = "All", sort = "", page = 1, limit = 10) => {
    return axios.get(api, {
        params: {
            search,
            category,
            sort,
            page,
            limit,
        },
    })
}
export const updateProduct=(id,product)=>{
    return axios.put(`${api}/${id}`,product)
    }
export const createProduct = (product) => axios.post(api,product)

export const getCategories = () => axios.get(categoryApi)
export const deleteProduct = (id) => axios.delete(`${api}/${id}`)