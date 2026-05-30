import { User } from "./User";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  password_confirmation: string;
  remember: boolean;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  code: string;
  password: string;
  password_confirmation: string;
}

export interface UpdateProfileRequest {
  first_name: string;
  last_name: string;
  email: string;
}

export interface UpdatePasswordRequest {
  current_password: string;
  password: string;
  password_confirmation: string;
}

export interface MessageResponse {
  message: string;
  success?: boolean;
  status?: boolean;
}

export interface LoginResponse {
  token?: string;
  Token?: string;
  access_token?: string;
  is_verify?: boolean;
  user?: User;
  message?: string;
}

export interface UpdateProfileResponse {
  message: string;
  user: User;
}
