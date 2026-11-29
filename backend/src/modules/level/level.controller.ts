import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common"
import { LevelService } from "./level.service"
import { CreateLevelDto } from "./dto/create-level.dto"
import { UpdateLevelDto } from "./dto/update-level.dto"

@Controller('levels')
export class LevelController {
    constructor(private readonly levelService: LevelService){}

    @Post()
    create(@Body() dto: CreateLevelDto){
        return this.levelService.create(dto)
    }

    @Get()
    findAll(){
        return this.levelService.findAll()
    }

    @Get(':id')
    findOne(@Param('id') id: string){
        return this.levelService.findOne(id)
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() dto: UpdateLevelDto){
        return this.levelService.update(id, dto)
    }

    @Delete(':id')
    remove(@Param('id') id: string){
        return this.levelService.remove(id)
    }
}
