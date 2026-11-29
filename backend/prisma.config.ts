import "dotenv/config"
import { defineConfig } from "prisma/config"
import { conf } from "./src/core/config"

export default defineConfig({
    schema: "prisma/schema.prisma",
    migrations: {
        path: "prisma/migrations"
    },
    datasource: {
        url: conf.DB_URL
    }
})
