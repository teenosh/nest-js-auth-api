import { ItemRarity } from "src/enums/item-rarity.enum";
import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn, Unique } from "typeorm";


@Entity()
@Unique('UQ_NAME', ['name'])
export class ItemData{
    @PrimaryGeneratedColumn()
    itemId: number;

    @Column()
    name: string;

    @Column({ default: 0})
    price: number

    @Column()
    description: string;

    @Column({
        type: 'enum',
        enum: ItemRarity,
        default: ItemRarity.COMMON
    })
    rarity: ItemRarity

    @PrimaryColumn()
    userId: number;
}