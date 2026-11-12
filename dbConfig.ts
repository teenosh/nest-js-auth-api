import { DataSourceOptions } from "typeorm";
import * as dotenv from 'dotenv';
dotenv.config();

export const pgConfig: DataSourceOptions = {
    url: process.env.DATABASE_URL,
    type: "postgres",
    port: parseInt(process.env.PORT || '3000', 10),
    entities: [__dirname+'/**/*.entity{.ts,.js}'],
    synchronize: true,
}