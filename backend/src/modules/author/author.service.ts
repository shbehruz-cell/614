import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common"
import { PrismaService } from "../../core/database/prisma.service"
import { CreateAuthorDto } from "./dto/create-author.dto"
import { UpdateAuthorDto } from "./dto/update-author.dto"
import { successRes } from "../../infrastructure/lib/successRes"

@Injectable()
export class AuthorService {
    constructor(private readonly db: PrismaService){}

    async create(dto: CreateAuthorDto){
        const existsAuthor = await this.db.author.findUnique({where: {fullName: dto.fullName}})
        if(existsAuthor){
            throw new ConflictException('Bu muallif allaqachon mavjud')
        }
        const author = await this.db.author.create({data: dto})
        return successRes(author, 201)
    }

    async findAll(){
        const authors = await this.db.author.findMany({orderBy: {createdAt: 'desc'}})
        return successRes(authors)
    }

    async findOne(id: string){
        const author = await this.db.author.findUnique({where: {id}})
        if(!author){
            throw new NotFoundException('Muallif topilmadi')
        }
        return successRes(author)
    }

    async update(id: string, dto: UpdateAuthorDto){
        await this.findOne(id)
        if(dto.fullName){
            const existsAuthor = await this.db.author.findFirst({where: {fullName: dto.fullName, NOT: {id}}})
            if(existsAuthor){
                throw new ConflictException('Bu muallif allaqachon mavjud')
            }
        }
        const author = await this.db.author.update({where: {id}, data: dto})
        return successRes(author)
    }

    async remove(id: string){
        await this.findOne(id)
        const books = await this.db.book.count({where: {authorId: id}})
        if(books){
            throw new BadRequestException("Bu muallifga bog'langan kitoblar bor")
        }
        await this.db.author.delete({where: {id}})
        return successRes({})
    }
}
