import { ApiProperty } from "@nestjs/swagger"
import { IsNotEmpty, IsString } from "class-validator"

export class CreateCategoryDto {
    @ApiProperty({
        type: String,
        example: "Tarix",
        description: 'Category name'
    })
    @IsString()
    @IsNotEmpty()
    name!: string
}
