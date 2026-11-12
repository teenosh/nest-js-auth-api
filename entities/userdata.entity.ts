import { Column, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity()
@Unique('UQ_LOGIN', ['login'])
@Unique('UQ_EMAIL', ['email'])
export class UserData{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    login:string;

    @Column()
    email:string;

    @Column()
    password:string;
}