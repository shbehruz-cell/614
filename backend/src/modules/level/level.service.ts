import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common"
import { PrismaService } from "../../core/database/prisma.service"
import { CreateLevelDto } from "./dto/create-level.dto"
import { UpdateLevelDto } from "./dto/update-level.dto"
import { successRes } from "../../infrastructure/lib/successRes"

@Injectable()
export class LevelService {
    constructor(private readonly db: PrismaService){}

    async create(dto: CreateLevelDto){
        const existsLevel = await this.db.level.findUnique({where: {name: dto.name}})
        if(existsLevel){
            throw new ConflictException('Bu daraja allaqachon mavjud')
        }
        const level = await this.db.level.create({data: dto})
        return successRes(level, 201)
    }

    async findAll(){
        const levels = await this.db.level.findMany({orderBy: {createdAt: 'desc'}})
        return successRes(levels)
    }

    async findOne(id: string){
        const level = await this.db.level.findUnique({where: {id}})
        if(!level){
            throw new NotFoundException('Daraja topilmadi')
        }
        return successRes(level)
    }

    async update(id: string, dto: UpdateLevelDto){
        await this.findOne(id)
        if(dto.name){
            const existsLevel = await this.db.level.findFirst({where: {name: dto.name, NOT: {id}}})
            if(existsLevel){
                throw new ConflictException('Bu daraja allaqachon mavjud')
            }
        }
        const level = await this.db.level.update({where: {id}, data: dto})
        return successRes(level)
    }

    async remove(id: string){
        await this.findOne(id)
        const books = await this.db.book.count({where: {levelId: id}})
        if(books){
            throw new BadRequestException("Bu darajaga bog'langan kitoblar bor")
        }
        await this.db.level.delete({where: {id}})
        return successRes({})
    }
}
