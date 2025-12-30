import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken"
interface IPayload {
    user_id: string
    email: string
}
const ACCESS_KEY = process.env.JWT_ACCESS_SECRET as string
const REFRESH_KEY = process.env.JWT_REFRESH_SECRET as string

export const createToken = (payload: IPayload) => {
    const accessToken = jwt.sign(payload, ACCESS_KEY, {expiresIn: "10m"})
    const refreshToken = jwt.sign(payload, REFRESH_KEY, {expiresIn: "7d"})

    return {accessToken, refreshToken}
}

