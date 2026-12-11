import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/auth",
  headers: {
    "Content-Type": "application/json",
  },
});

export const register = (user) =>
  API.post("/register", user);

export const login = (user) =>
  API.post("/login", user);

export const saveToken = (token) =>
  localStorage.setItem("token", token);

export const getToken = () =>
  localStorage.getItem("token");

export const logout = () =>
  localStorage.removeItem("token");

export const isLoggedIn = () =>
  !!localStorage.getItem("token");