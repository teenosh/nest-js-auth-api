import { Type } from "class-transformer";
import { IsEnum, IsNumber, IsOptional, IsPositive, Max, Min } from "class-validator";
import { IsLessThanOrEqualTo } from "src/decorators/less-or-equal.decorator";
import { ItemRarity } from "src/enums/item-rarity.enum";
import { PriceOrder } from "src/enums/price-order.enum";
import { DEFAULT_PAGE_SIZE, MAX_INT } from "src/utils/constants";

export class PaginationDto{
    @IsNumber()
    @Min(0)
    @IsOptional()
    @Type(() => Number)
    skip: number = 0;

    @IsNumber()
    @IsPositive()
    @IsOptional()
    @Max(100)
    @Type(() => Number)
    limit: number = DEFAULT_PAGE_SIZE;

    @IsNumber()
    @IsPositive()
    @IsOptional()
    @Type(() => Number)
    maxPrice: number = MAX_INT;

    @IsNumber()
    @Min(0)
    @IsOptional()
    @Type(() => Number)
    @IsLessThanOrEqualTo('maxPrice', { message: 'minPrice cannot be greater than maxPrice' })
    minPrice: number = 0;

    @IsOptional()
    @IsEnum(ItemRarity)
    rarity: ItemRarity;
    
    @IsOptional()
    @IsEnum(PriceOrder)
    order: PriceOrder = PriceOrder.ASC;
}