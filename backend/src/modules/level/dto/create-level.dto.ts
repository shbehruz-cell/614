import { ApiProperty } from "@nestjs/swagger"
import { IsNotEmpty, IsString } from "class-validator"

export class CreateLevelDto {
    @ApiProperty({
        type: String,
        example: "Boshlang'ich",
        description: 'Level name'
    })
    @IsString()
    @IsNotEmpty()
    name!: string
}
