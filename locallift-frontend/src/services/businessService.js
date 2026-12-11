import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ===========================================
// BUSINESS APIs
// ===========================================

export const getAllBusinesses = () =>
  API.get("/businesses");

export const getBusinessById = (id) =>
  API.get(`/businesses/${id}`);

export const getOfflineBusinesses = () =>
  API.get("/businesses/offline");

export const getOnlineBusinesses = () =>
  API.get("/businesses/online");

export const getBusinessesByCategory = (category) =>
  API.get(`/businesses/category/${category}`);

export const searchBusinesses = (keyword) =>
  API.get(`/businesses/search?keyword=${keyword}`);

export const getNearbyBusinesses = (lat, lng) =>
  API.get(`/businesses/nearby?lat=${lat}&lng=${lng}`);

export const getFeaturedBusinesses = () =>
  API.get("/businesses/featured");

export const getLatestBusinesses = () =>
  API.get("/businesses/latest");

export const getMyBusinesses = () =>
  API.get("/businesses/my");

export const createBusiness = (business) =>
  API.post("/businesses", business);

export const updateBusiness = (id, business) =>
  API.put(`/businesses/${id}`, business);

export const deleteBusiness = (id) =>
  API.delete(`/businesses/${id}`);

export const updateBusinessStatus = (id, status) =>
  API.patch(`/businesses/${id}/status`, { status });

// ===========================================
// PRODUCT APIs
// ===========================================

export const getProducts = () =>
  API.get("/products");

export const getProductById = (id) =>
  API.get(`/products/${id}`);

export const getProductsByBusiness = (businessId) =>
  API.get(`/products/business/${businessId}`);

export const searchProducts = (keyword) =>
  API.get(`/products/search?keyword=${keyword}`);

export const createProduct = (product) =>
  API.post("/products", product);

export const updateProduct = (id, product) =>
  API.put(`/products/${id}`, product);

export const deleteProduct = (id) =>
  API.delete(`/products/${id}`);

// ===========================================
// CATEGORY APIs
// ===========================================

export const getCategories = () =>
  API.get("/categories");

// ===========================================
// REVIEW APIs
// ===========================================

export const getReviews = (businessId) =>
  API.get(`/reviews/business/${businessId}`);

export const createReview = (review) =>
  API.post("/reviews", review);

export const updateReview = (id, review) =>
  API.put(`/reviews/${id}`, review);

export const deleteReview = (id) =>
  API.delete(`/reviews/${id}`);

// ===========================================
// USER APIs
// ===========================================

export const getProfile = () =>
  API.get("/users/profile");

export const updateProfile = (user) =>
  API.put("/users/profile", user);

// ===========================================
// FILE UPLOAD APIs (Optional)
// ===========================================

export const uploadImage = (formData) =>
  API.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export default API;