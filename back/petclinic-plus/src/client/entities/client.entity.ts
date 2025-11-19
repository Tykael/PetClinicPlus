import { User } from "src/user/entities/user.entity";
import { Column, CreateDateColumn, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";

export class Client {

    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column()
    firstName:string;

    @Column()
    lastName:string;

    @Column({unique:true})
    dni:string;

    @Column({unique:true})
    email:string;

    @Column({nullable:true})
    phoneNumber:string;

    @Column({nullable:true})
    address:string;

    //Relacion con Usuario (Login Web) - Opcional
    @OneToOne(() => User, {eager:true})
    @JoinColumn({name: 'userId'})
    user: User;

    /* //Relacion con Mascotas (Uno a muchos)
    @OneToMany(() => Pet, (pet) => pet.owner)
    pets: Pet[];
    */

    @CreateDateColumn()
    createdAt: Date;

    @CreateDateColumn()
    updatedAt: Date;
}
