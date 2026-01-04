export interface IAuthBody {
  user_name: string;
  email: string;
  password: string;
}
export interface JwtPayload {
  user_id: string;
  iat?: number;
  exp?: number;
}