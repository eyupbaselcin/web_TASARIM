import { client } from "./client";
import type { User } from "../types/user";

export interface LoginResponse {
  token: string;
  user: User;
}

// POST /auth/register → 201 { _id, name, email }
export async function register(name: string, email: string, password: string): Promise<User> {
  const { data } = await client.post<User>("/auth/register", { name, email, password });
  return data;
}

// POST /auth/login → 200 { token, user }
export async function login(email: string, password: string): Promise<LoginResponse> {
  const { data } = await client.post<LoginResponse>("/auth/login", { email, password });
  return data;
}

// GET /auth/me → token sahibi
export async function getCurrentUser(): Promise<User> {
  const { data } = await client.get<User>("/auth/me");
  return data;
}
