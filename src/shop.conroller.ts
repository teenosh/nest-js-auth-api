import { Controller, Post, UseGuards, ValidationPipe, Body, Get, Param, ParseIntPipe, HttpException, HttpStatus, Query } from '@nestjs/common';
import { ShopService } from './shop.service';
import { JwtAuthGuard } from './guards/jwt.guard';
import { CreateItemDto } from 'dto/create-item.dto';
import { CurrentUser } from './decorators/current-user.decorator';
import { PaginationDto } from 'dto/pagination.dto';



@Controller('/shop')
export class ShopConroller {
    constructor(
        private readonly shopService: ShopService,
    ){}

    @Get()
    async getCatalog(@Query(ValidationPipe) paginationDto: PaginationDto) {
        return await this.shopService.getShop(paginationDto);
    }

    @Get(':id')
    async getItem(@Param('id', ParseIntPipe) id: number) {
        const item = await this.shopService.getItemFromId(id);
        
        if (!item){
            throw new HttpException(
                {
                statusCode: HttpStatus.NOT_FOUND,
                message: "Item with this ID does not exist",
                error: "NOT FOUND"
                },
                HttpStatus.NOT_FOUND,
            )
        }

        return item;
    }

    @Post()
    @UseGuards(JwtAuthGuard)
    createItem(@Body(ValidationPipe) createItemDto: CreateItemDto, @CurrentUser() user: { id: number; name: string; email: string }){
        return this.shopService.createItem(createItemDto, user.id)
    }

}