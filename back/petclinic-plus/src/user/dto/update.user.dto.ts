// PartialType hace que todos los campos de CreateUserDto sean opcionales
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create.user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {}