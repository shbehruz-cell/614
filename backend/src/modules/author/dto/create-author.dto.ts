import { ApiProperty } from "@nestjs/swagger"
import { IsNotEmpty, IsString } from "class-validator"

export class CreateAuthorDto {
    @ApiProperty({
        type: String,
        example: "Robert Fisher",
        description: 'Author fullName'
    })
    @IsString()
    @IsNotEmpty()
    fullName!: string
}
