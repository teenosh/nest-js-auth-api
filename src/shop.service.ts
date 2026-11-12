import { Injectable, Req } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateItemDto } from "dto/create-item.dto";
import { PaginationDto } from "dto/pagination.dto";
import { ItemData } from "entities/itemdata.entity";
import { Any, Between, Repository } from "typeorm";
import { DEFAULT_PAGE_SIZE, MAX_INT } from "./utils/constants";
import { plainToInstance } from "class-transformer";
import { ResponseItemDto } from "dto/response-item.dto";

@Injectable()
export class ShopService {
    constructor(
        @InjectRepository(ItemData) private itemDataRepo: Repository<ItemData>,
        private jwtService: JwtService
    ){}

    async getShop(paginationDto: PaginationDto){
        // 1. Создаем базовый фильтр по цене
        const whereConditions: any = {
            price: Between(
                paginationDto.minPrice, 
                paginationDto.maxPrice
            ),
        };

        // 2. Если rarity передан, добавляем его в фильтр. 
        // Если undefined — свойство не добавится, и база вернет ВСЕ редкости.
        if (paginationDto.rarity) {
            whereConditions.rarity = paginationDto.rarity;
        }

        // 3. Добавляем await (исправлена критическая ошибка асинхронности)
        const allItems = await this.itemDataRepo.find({
            skip: paginationDto.skip,
            take: paginationDto.limit,
            where: whereConditions, 
            order: {
                price: paginationDto.order
            }
        });

        return plainToInstance(ResponseItemDto, allItems);
    }

    async getItemFromId(id: number){
        const item = await this.itemDataRepo.findOneBy({ itemId: id });

        return plainToInstance(ResponseItemDto, item);
    }

    async createItem(createItemDto: CreateItemDto, userId: number){
        const itemCheck = await this.checkItemExists(createItemDto.name);

        if (!itemCheck) return null;

        const newCreateItemDto = {name: createItemDto.name, description: createItemDto.description, rarity: createItemDto.rarity, price: createItemDto.price, userId: userId}
        return await this.itemDataRepo.save(newCreateItemDto);
    }

    async checkItemExists(name: string): Promise<boolean> {
    // Returns true if found, false otherwise
    return await this.itemDataRepo.existsBy({ name }); 
  }
}