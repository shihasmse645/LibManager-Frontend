import axios, { AxiosInstance } from "axios";

const API_BASE_URL = "https://librarymanagementbackend-production-2605.up.railway.app";

// Create Axios instance
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Axios interceptor to attach token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Axios interceptor for handling responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("user_data");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;

// API endpoints
export const authAPI = {
  login: (email: string, password: string) =>
    api.post("/api/login", { email, password }),
  register: (name: string, email: string, password: string, password_confirmation: string) =>
    api.post("/api/register", { name, email, password, password_confirmation }),
};

export const dashboardAPI = {
  getDashboard: () => api.get("/api/dashboard"),
};

export const categoriesAPI = {
  getCategories: () => api.get("/api/categories"),
  createCategory: (name: string, description: string) =>
    api.post("/api/categories", { name, description }),
  updateCategory: (id: number, name: string, description: string) =>
    api.put(`/api/categories/${id}`, { name, description }),
  deleteCategory: (id: number) => api.delete(`/api/categories/${id}`),
};

export const booksAPI = {
  getBooks: () => api.get("/api/books"),
  createBook: (data: any) => api.post("/api/books", data),
  updateBook: (id: number, data: any) => api.put(`/api/books/${id}`, data),
  deleteBook: (id: number) => api.delete(`/api/books/${id}`),
};

export const issueAPI = {
  issueBook: (data: any) => api.post("/api/issue-book", data),
  returnBook: (data: any) => api.post("/api/return-book", data),
  getIssues: () => api.get("/api/issues"),
  getIssueById: (id: number) => api.get(`/api/issues/${id}`),
};
