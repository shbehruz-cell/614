import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common"
import { PrismaService } from "../../core/database/prisma.service"
import { CreateCategoryDto } from "./dto/create-category.dto"
import { UpdateCategoryDto } from "./dto/update-category.dto"
import { successRes } from "../../infrastructure/lib/successRes"

@Injectable()
export class CategoryService {
    constructor(private readonly db: PrismaService){}

    async create(dto: CreateCategoryDto){
        const existsCategory = await this.db.category.findUnique({where: {name: dto.name}})
        if(existsCategory){
            throw new ConflictException('Bu kategoriya allaqachon mavjud')
        }
        const category = await this.db.category.create({data: dto})
        return successRes(category, 201)
    }

    async findAll(){
        const categories = await this.db.category.findMany({orderBy: {createdAt: 'desc'}})
        return successRes(categories)
    }

    async findOne(id: string){
        const category = await this.db.category.findUnique({where: {id}})
        if(!category){
            throw new NotFoundException('Kategoriya topilmadi')
        }
        return successRes(category)
    }

    async update(id: string, dto: UpdateCategoryDto){
        await this.findOne(id)
        if(dto.name){
            const existsCategory = await this.db.category.findFirst({where: {name: dto.name, NOT: {id}}})
            if(existsCategory){
                throw new ConflictException('Bu kategoriya allaqachon mavjud')
            }
        }
        const category = await this.db.category.update({where: {id}, data: dto})
        return successRes(category)
    }

    async remove(id: string){
        await this.findOne(id)
        const books = await this.db.book.count({where: {categoryId: id}})
        if(books){
            throw new BadRequestException("Bu kategoriyaga bog'langan kitoblar bor")
        }
        await this.db.category.delete({where: {id}})
        return successRes({})
    }
}
