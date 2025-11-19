import { Exclude } from "class-transformer";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Role } from "../../role/entities/role.entity";

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column()
    firstName:string;

    @Column()
    lastName:string;

    @Column({unique:true})
    email:string;

    @Column()
    @Exclude()
    password:string;

    @Column({nullable:true})
    phoneNumber:string;

    @Column({default:true})
    isActive:boolean;

    //Relacion a usuarios: Muchos usuarios pertenecen a un rol
    @ManyToOne(() => Role, (role) => role.users, {eager:true}) //Eager true: trae el rol automaticamente al buscar el usuario
    @JoinColumn({name: 'roleId'})
    role: Role;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}