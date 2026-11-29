import { ApiProperty } from "@nestjs/swagger"
import { IsNotEmpty, IsString } from "class-validator"

export class CreateLanguageDto {
    @ApiProperty({
        type: String,
        example: "O'zbek",
        description: 'Language name'
    })
    @IsString()
    @IsNotEmpty()
    name!: string

    @ApiProperty({
        type: String,
        example: "O'z",
        description: 'Language short code'
    })
    @IsString()
    @IsNotEmpty()
    code!: string
}
