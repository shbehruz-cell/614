import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UploadedFile, UseInterceptors } from "@nestjs/common"
import { FileInterceptor } from "@nestjs/platform-express"
import { ApiConsumes } from "@nestjs/swagger"
import { BookService } from "./book.service"
import { CreateBookDto } from "./dto/create-book.dto"
import { UpdateBookDto } from "./dto/update-book.dto"
import { FindBookDto } from "./dto/find-book.dto"
import { ImageValidationPipe } from "../../common/pipe/image-validation.pipe"

@Controller('books')
export class BookController {
    constructor(private readonly bookService: BookService){}

    @Post()
    @ApiConsumes('multipart/form-data')
    @UseInterceptors(FileInterceptor('image', {
        limits: {
            fileSize: 10 * 1024 * 1024
        }
    }))
    create(
        @Body() dto: CreateBookDto,
        @UploadedFile(new ImageValidationPipe) image?: Express.Multer.File
    ){
        return this.bookService.create(dto, image)
    }

    @Get()
    findAll(@Query() query: FindBookDto){
        return this.bookService.findAll(query)
    }

    @Get(':id')
    findOne(@Param('id') id: string){
        return this.bookService.findOne(id)
    }

    @Patch(':id')
    @ApiConsumes('multipart/form-data')
    @UseInterceptors(FileInterceptor('image', {
        limits: {
            fileSize: 10 * 1024 * 1024
        }
    }))
    update(
        @Param('id') id: string,
        @Body() dto: UpdateBookDto,
        @UploadedFile(new ImageValidationPipe) image?: Express.Multer.File
    ){
        return this.bookService.update(id, dto, image)
    }

    @Delete(':id')
    remove(@Param('id') id: string){
        return this.bookService.remove(id)
    }
}
