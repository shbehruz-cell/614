import { ApiPropertyOptional } from "@nestjs/swagger"
import { Type } from "class-transformer"
import { IsInt, IsNumber, IsOptional, IsString, Max, Min } from "class-validator"

export class FindBookDto {
    @ApiPropertyOptional({
        type: String,
        example: 'Fisher',
        description: 'Search by title'
    })
    @IsString()
    @IsOptional()
    search?: string

    @ApiPropertyOptional({
        type: String,
        description: 'Language id'
    })
    @IsString()
    @IsOptional()
    languageId?: string

    @ApiPropertyOptional({
        type: String,
        description: 'Level id'
    })
    @IsString()
    @IsOptional()
    levelId?: string

    @ApiPropertyOptional({
        type: String,
        description: 'Category id'
    })
    @IsString()
    @IsOptional()
    categoryId?: string

    @ApiPropertyOptional({
        type: Number,
        example: 3,
        description: 'Minimum rating'
    })
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    @Max(5)
    @IsOptional()
    rating?: number

    @ApiPropertyOptional({
        type: Number,
        example: 1,
        description: 'Page number'
    })
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @IsOptional()
    page?: number

    @ApiPropertyOptional({
        type: Number,
        example: 5,
        description: 'Books per page'
    })
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @IsOptional()
    limit?: number
}
