import axios from 'axios'

const api = axios.create({ baseURL: 'https://your-api.com/api' })

api.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject(err.response?.data?.message || 'Something went wrong')
)

export default api