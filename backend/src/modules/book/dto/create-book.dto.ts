import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger"
import { Type } from "class-transformer"
import { IsNotEmpty, IsNumber, IsOptional, IsString, Max, Min } from "class-validator"

export class CreateBookDto {
    @ApiProperty({
        type: String,
        example: "Bobbi Fisher shaxmatni o'ynashni o'rgatadi",
        description: 'Book title'
    })
    @IsString()
    @IsNotEmpty()
    title!: string

    @ApiProperty({
        type: Number,
        example: 205000,
        description: 'Book price'
    })
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    price!: number

    @ApiPropertyOptional({
        type: Number,
        example: 155000,
        description: 'Book price with discount'
    })
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    @IsOptional()
    newPrice?: number

    @ApiPropertyOptional({
        type: Number,
        example: 3.5,
        description: 'Book rating'
    })
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    @Max(5)
    @IsOptional()
    rating?: number

    @ApiProperty({
        type: String,
        description: 'Language id'
    })
    @IsString()
    @IsNotEmpty()
    languageId!: string

    @ApiProperty({
        type: String,
        description: 'Level id'
    })
    @IsString()
    @IsNotEmpty()
    levelId!: string

    @ApiProperty({
        type: String,
        description: 'Category id'
    })
    @IsString()
    @IsNotEmpty()
    categoryId!: string

    @ApiProperty({
        type: String,
        description: 'Author id'
    })
    @IsString()
    @IsNotEmpty()
    authorId!: string

    @ApiProperty({
        type: 'string',
        format: 'binary',
        description: 'Book image'
    })
    @IsOptional()
    image?: any
}
