import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);

  app.useGlobalPipes(new ValidationPipe({
  whitelist: true, // Elimina propiedades no definidas en el DTO
  forbidNonWhitelisted: true, // Lanza error si envían propiedades extra
}));
}


bootstrap();
