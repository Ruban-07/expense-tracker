import api from "./client";
import type {
  User,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
} from "@/types";

export const authApi = {
  login: (data: LoginRequest): Promise<{ data: LoginResponse }> =>
    api.post("/auth/login", data),

  register: (data: RegisterRequest): Promise<{ data: User }> =>
    api.post("/auth/register", data),
};
