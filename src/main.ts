import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // O segredo está aqui: o '0.0.0.0' avisa o NestJS para aceitar 
  // conexões de fora (do ESP32 que está vindo através do Windows)
  await app.listen(3000, '0.0.0.0');
}
bootstrap();