import { config } from "dotenv"
config()

export const conf = {
    PORT: Number(process.env.PORT),
    DB_URL: String(process.env.DATABASE_URL),
    BASE_URL: String(process.env.BASE_URL),
    FILE_PATH: String(process.env.FILE_PATH)
}
