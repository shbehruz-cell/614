import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common"
import { PrismaService } from "../../core/database/prisma.service"
import { CreateBookDto } from "./dto/create-book.dto"
import { UpdateBookDto } from "./dto/update-book.dto"
import { FindBookDto } from "./dto/find-book.dto"
import { successRes } from "../../infrastructure/lib/successRes"
import { File } from "../../infrastructure/lib/File"

@Injectable()
export class BookService {
    constructor(private readonly db: PrismaService){}

    private readonly include = {
        language: true,
        level: true,
        category: true,
        author: true
    }

    private async checkRelations(dto: UpdateBookDto){
        if(dto.languageId){
            const language = await this.db.language.findUnique({where: {id: dto.languageId}})
            if(!language){
                throw new NotFoundException('Til topilmadi')
            }
        }
        if(dto.levelId){
            const level = await this.db.level.findUnique({where: {id: dto.levelId}})
            if(!level){
                throw new NotFoundException('Daraja topilmadi')
            }
        }
        if(dto.categoryId){
            const category = await this.db.category.findUnique({where: {id: dto.categoryId}})
            if(!category){
                throw new NotFoundException('Kategoriya topilmadi')
            }
        }
        if(dto.authorId){
            const author = await this.db.author.findUnique({where: {id: dto.authorId}})
            if(!author){
                throw new NotFoundException('Muallif topilmadi')
            }
        }
    }

    async create(dto: CreateBookDto, image?: Express.Multer.File){
        if(!image){
            throw new BadRequestException('Kitob rasmi yuklanishi kerak')
        }
        await this.checkRelations(dto)
        if(dto.newPrice !== undefined && dto.newPrice >= dto.price){
            throw new BadRequestException("Yangi narx eski narxdan kichik bo'lishi kerak")
        }
        delete dto.image
        const imageUrl = await File.create(image)
        const book = await this.db.book.create({data: {...dto, imageUrl}, include: this.include})
        return successRes(book, 201)
    }

    async findAll(query: FindBookDto){
        const page = query.page || 1
        const limit = query.limit || 5

        const where: any = {}
        if(query.search){
            where.title = {contains: query.search, mode: 'insensitive'}
        }
        if(query.languageId){
            where.languageId = query.languageId
        }
        if(query.levelId){
            where.levelId = query.levelId
        }
        if(query.categoryId){
            where.categoryId = query.categoryId
        }
        if(query.rating){
            where.rating = {gte: query.rating}
        }

        const [books, total] = await Promise.all([
            this.db.book.findMany({
                where,
                include: this.include,
                orderBy: {createdAt: 'desc'},
                skip: (page - 1) * limit,
                take: limit
            }),
            this.db.book.count({where})
        ])
        return successRes({
            books,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        })
    }

    async findOne(id: string){
        const book = await this.db.book.findUnique({where: {id}, include: this.include})
        if(!book){
            throw new NotFoundException('Kitob topilmadi')
        }
        return successRes(book)
    }

    async update(id: string, dto: UpdateBookDto, image?: Express.Multer.File){
        const oldBook = await this.db.book.findUnique({where: {id}})
        if(!oldBook){
            throw new NotFoundException('Kitob topilmadi')
        }
        await this.checkRelations(dto)
        const price = dto.price ?? oldBook.price
        const newPrice = dto.newPrice ?? oldBook.newPrice
        if(newPrice !== null && newPrice >= price){
            throw new BadRequestException("Yangi narx eski narxdan kichik bo'lishi kerak")
        }
        let imageUrl = oldBook.imageUrl
        if(image){
            if(imageUrl && await File.exist(imageUrl)){
                await File.delete(imageUrl)
            }
            imageUrl = await File.create(image)
        }
        delete dto.image
        const book = await this.db.book.update({where: {id}, data: {...dto, imageUrl}, include: this.include})
        return successRes(book)
    }

    async remove(id: string){
        const book = await this.db.book.findUnique({where: {id}})
        if(!book){
            throw new NotFoundException('Kitob topilmadi')
        }
        if(book.imageUrl && await File.exist(book.imageUrl)){
            await File.delete(book.imageUrl)
        }
        await this.db.book.delete({where: {id}})
        return successRes({})
    }
}
