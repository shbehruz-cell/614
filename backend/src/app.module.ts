import { Module } from "@nestjs/common"
import { PrismaModule } from "./core/database/prisma.module"
import { LanguageModule } from "./modules/language/language.module"
import { LevelModule } from "./modules/level/level.module"
import { CategoryModule } from "./modules/category/category.module"
import { AuthorModule } from "./modules/author/author.module"
import { BookModule } from "./modules/book/book.module"

@Module({
    imports: [PrismaModule, LanguageModule, LevelModule, CategoryModule, AuthorModule, BookModule]
})
export class AppModule {}
