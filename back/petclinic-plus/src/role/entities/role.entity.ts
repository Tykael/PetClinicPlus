import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../user/entities/user.entity";

export enum RoleName {
  ADMIN = 'admin',
  VETERINARIO = 'veterinario',
  RECEPCIONISA = 'recepcionisa',
  CLIENTE_WEB = 'cliente_web',
}

@Entity('roles')
export class Role {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({
        type: 'enum',
        enum: RoleName,
        default: RoleName.CLIENTE_WEB,
        unique: true,
    })
    name: RoleName;

    @Column({nullable:true})
    description: string;

    //Relacion inversa con la entidad User: Un rol puede tener muchos usuarios
    @OneToMany(() => User, (user) => user.role)
    users: User[];
}