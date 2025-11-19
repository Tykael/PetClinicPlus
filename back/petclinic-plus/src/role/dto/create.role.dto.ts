import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { RoleName } from '../entities/role.entity';

export class CreateRoleDto {
  @IsNotEmpty()
  @IsEnum(RoleName, { message: 'El rol debe ser uno de los valores permitidos' })
  name: RoleName;

  @IsOptional()
  @IsString()
  description?: string;
}