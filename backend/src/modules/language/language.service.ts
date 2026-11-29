import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common"
import { PrismaService } from "../../core/database/prisma.service"
import { CreateLanguageDto } from "./dto/create-language.dto"
import { UpdateLanguageDto } from "./dto/update-language.dto"
import { successRes } from "../../infrastructure/lib/successRes"

@Injectable()
export class LanguageService {
    constructor(private readonly db: PrismaService){}

    async create(dto: CreateLanguageDto){
        const existsLanguage = await this.db.language.findFirst({where: {OR: [{name: dto.name}, {code: dto.code}]}})
        if(existsLanguage){
            throw new ConflictException('Bu til allaqachon mavjud')
        }
        const language = await this.db.language.create({data: dto})
        return successRes(language, 201)
    }

    async findAll(){
        const languages = await this.db.language.findMany({orderBy: {createdAt: 'desc'}})
        return successRes(languages)
    }

    async findOne(id: string){
        const language = await this.db.language.findUnique({where: {id}})
        if(!language){
            throw new NotFoundException('Til topilmadi')
        }
        return successRes(language)
    }

    async update(id: string, dto: UpdateLanguageDto){
        await this.findOne(id)
        if(dto.name || dto.code){
            const existsLanguage = await this.db.language.findFirst({where: {OR: [{name: dto.name}, {code: dto.code}], NOT: {id}}})
            if(existsLanguage){
                throw new ConflictException('Bu til allaqachon mavjud')
            }
        }
        const language = await this.db.language.update({where: {id}, data: dto})
        return successRes(language)
    }

    async remove(id: string){
        await this.findOne(id)
        const books = await this.db.book.count({where: {languageId: id}})
        if(books){
            throw new BadRequestException("Bu tilga bog'langan kitoblar bor")
        }
        await this.db.language.delete({where: {id}})
        return successRes({})
    }
}
