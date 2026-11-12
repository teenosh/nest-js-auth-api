import { IsEnum, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { ItemRarity } from "src/enums/item-rarity.enum";

export class CreateItemDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNumber()
    price: number;

    @IsEnum(ItemRarity, {message: "Rarity must be one of: Common, Rare, Epic, Legendary, Six Seven"})
    rarity: ItemRarity;

    @IsString()
    description: string;

}