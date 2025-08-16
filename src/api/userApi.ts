import axios from "axios";
import type { User } from "../types/user";

const API_URL = "https://689c2b7a58a27b18087d1a25.mockapi.io/Users"; 

export const getUsers = async () => {
  return await axios.get<User[]>(API_URL);
};

export const createUser = async (user: Omit<User, "id">) => {
  return await axios.post<User>(API_URL, user);
};

export const deleteUser = async (id: number) => {
  return await axios.delete(`${API_URL}/${id}`);
};
