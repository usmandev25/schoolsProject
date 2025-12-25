import { pool } from "../../plugins/postgres";
import bcrypt from "bcryptjs";

export interface IBody {
  user_name: string;
  email: string;
  password: string;
}

export const registerService = async (body: IBody) => {
  const founded = await pool.query("select * from users where email = $1", [
    body.email,
  ]);
  if ((founded.rowCount ?? 0) > 0) {
    throw { status: 409, message: "Email already in use" };
  }

  const hashPassword = await bcrypt.hash(body.password, 8);
  const response = await pool.query(
    "insert into users (user_name, email, password) values ($1, $2, $3) returning user_name, email",
    [body.user_name, body.email, hashPassword]
  );
  return response.rows[0];
};
