import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";
import { createToken } from "../../utils/token";
import { pool } from "../../plugins/postgres";
import bcrypt from "bcryptjs";
import { IAuthBody, JwtPayload } from "../../types/auth.type";


export const registerService = async (body: IAuthBody) => {
  const founded = await pool.query("select * from users where email = $1", [
    body.email,
  ]);
  if ((founded.rowCount ?? 0) > 0) {
    throw { status: 404, message: "Email already in use" };
  }

  const hashPassword = await bcrypt.hash(body.password, 8);
  const response = await pool.query(
    "insert into users (user_name, email, password) values ($1, $2, $3) returning user_name, email",
    [body.user_name, body.email, hashPassword]
  );
  return response.rows[0];
};

export const loginService = async (email: string, password: string) => {
  const newEmail = email.toLowerCase()
  const user = await pool.query(
    "select user_id, email, password from users where email = $1",
    [newEmail]
  );
  if (user.rowCount === 0) {
    throw { status: 409, message: "this email is not founded in base" };
  }
  const isCompare = await bcrypt.compare(password, user.rows[0].password);
  if (!isCompare) {
    throw { status: 401, message: "Invalide password" };
  }

  const token = createToken({
    user_id: user.rows[0].user_id,
    email: user.rows[0].newEmail,
  });

  const expires_at = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const refreshToken = await pool.query(
    "insert into refresh_tokens (user_id, token, expires_at) values ($1, $2, $3) returning expires_at, created_at, user_id",
    [user.rows[0].user_id, token.refreshToken, expires_at]
  );

  return {
    user_id: user.rows[0].user_id,
    email: user.rows[0].newEmail,
    token,
    refreshToken,
  };
};

export const getMeService = async (user_id: string) => {
  try {
    if (!user_id) {
      throw Error;
    }
    const response = await pool.query(
      "select * from users where user_id = $1",
      [user_id]
    );
    const finish = {
      user_id: response.rows[0].user_id,
      email: response.rows[0].email,
      created_at: response.rows[0].created_at,
      user_name: response.rows[0].user_name,
    };
    return finish;
  } catch (error: any) {
    throw error.message;
  }
};

export const refresh_token_service = async (
  refreshToken: string
): Promise<string> => {
  try {
    if (!refreshToken) {
      throw new Error("Refresh token is required");
    }

    const { rows } = await pool.query(
      "SELECT * FROM refresh_tokens WHERE token = $1 AND expires_at > NOW()",
      [refreshToken]
    );

    if (rows.length === 0) {
      throw new Error("Refresh token жок убактысы жокко");
    }

    const payload = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET!
    ) as JwtPayload;

    if (!payload.user_id) {
      throw new Error("Invalid token payload");
    }

    const newAccessToken = jwt.sign(
      { user_id: payload.user_id },
      process.env.JWT_ACCESS_SECRET!,
      { expiresIn: "15m" }
    );

    return newAccessToken;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const logoutService = async (refresh_token: string) => {
  try {
    if (!refresh_token) throw new Error("Refresh_token не найден");
    const response = await pool.query(
      "delete from refresh_tokens where token = $1",
      [refresh_token]
    );
    return response.rows[0];
  } catch (error) {
    throw error;
  }
};
