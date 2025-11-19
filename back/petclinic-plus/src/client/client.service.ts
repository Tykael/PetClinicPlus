import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { Repository } from 'typeorm';
import { Client } from './entities/client.entity';

@Injectable()
export class ClientService {
  constructor(
    private readonly clientRepository: Repository<Client>,
  ) {}

  async create(createClientDto: CreateClientDto): Promise<Client> {

    if (createClientDto.email) {
      const existingEmail = await this.clientRepository.findOneBy({
        email: createClientDto.email,
      });
      if (existingEmail) {
        throw new BadRequestException('Ya existe un cliente con este correo electrónico.');
    }
}

    if (createClientDto.dni) {
      const existingDni = await this.clientRepository.findOneBy({
        dni: createClientDto.dni,
      });
      if (existingDni) {
        throw new BadRequestException('Ya existe un cliente con este DNI.');
      }
    }

    const client = this.clientRepository.create(createClientDto);

    if (createClientDto.userId) {
      client.user = { id: createClientDto.userId} as any;
    }

    return this.clientRepository.save(client);

  }
  
  async findAll(): Promise<Client[]> {
    return this.clientRepository.find({
      order: {lastName: 'ASC'},
    });
  }

  async findOne(id: string): Promise<Client> {
    const client = await this.clientRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!client) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado.`);
    }
    return client;
  }

    async update(id: string, updateClientDto: UpdateClientDto): Promise<Client> {
      const client = await this.findOne(id);

      this.clientRepository.merge(client, updateClientDto);
      return this.clientRepository.save(client);
    }

    async remove(id: string): Promise<void> {
      const client = await this.findOne(id);
      await this.clientRepository.remove(client);
    }
}
