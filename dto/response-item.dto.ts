import { Exclude, Expose } from "class-transformer";
import { ItemRarity } from "src/enums/item-rarity.enum";

export class ResponseItemDto {
    @Exclude()
    itemId: number;

    @Expose()
    name: string;

    @Expose()
    price: number

    @Expose()
    description: string;

    @Expose()
    rarity: ItemRarity

    @Exclude()
    userId: number;
}