import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common"
import { LanguageService } from "./language.service"
import { CreateLanguageDto } from "./dto/create-language.dto"
import { UpdateLanguageDto } from "./dto/update-language.dto"

@Controller('languages')
export class LanguageController {
    constructor(private readonly languageService: LanguageService){}

    @Post()
    create(@Body() dto: CreateLanguageDto){
        return this.languageService.create(dto)
    }

    @Get()
    findAll(){
        return this.languageService.findAll()
    }

    @Get(':id')
    findOne(@Param('id') id: string){
        return this.languageService.findOne(id)
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() dto: UpdateLanguageDto){
        return this.languageService.update(id, dto)
    }

    @Delete(':id')
    remove(@Param('id') id: string){
        return this.languageService.remove(id)
    }
}
