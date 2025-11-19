import { Module } from '@nestjs/common';
import { ClientService } from './client.service';
import { ClientsController } from './client.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from './entities/client.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Client])],
  controllers: [ClientsController],
  providers: [ClientService],
  exports: [ClientService], // Exportamos por si otros módulos (Ventas/Mascotas) necesitan buscar clientes
})
export class ClientsModule {}