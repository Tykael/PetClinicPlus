import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from './entities/role.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Role])],
  exports: [TypeOrmModule], // Exportamos para que otros módulos puedan usar el repositorio de Roles si hace falta
})
export class RolesModule {}