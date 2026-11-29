import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"
import { conf } from "./core/config"
import { ValidationPipe } from "@nestjs/common"
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger"
import express from "express"
import { join } from "path"

export class App {
    static async main(){
        const app = await NestFactory.create(AppModule)
        const PORT = conf.PORT
        const url = '/api/v1'

        app.use(`${url}/uploads`, express.static(join(process.cwd(), conf.FILE_PATH)))

        app.useGlobalPipes(new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true
        }))

        app.enableCors()
        app.setGlobalPrefix(url)
        const config = new DocumentBuilder()
            .setTitle('UzChess backend')
            .setDescription('Kutubxona sahifasi uchun API')
            .setVersion('1.0')
            .build()
        const documentFactory = () => SwaggerModule.createDocument(app, config)
        SwaggerModule.setup(`${url}/docs`, app, documentFactory)

        await app.listen(PORT || 3000, ()=> console.log('server is running on', PORT))
    }
}
