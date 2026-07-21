import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DeviceLog } from './devices/device-log.entity';
import { DevicesService } from './devices/devices.service';

@Module({
  imports: [
    // 1. Carrega o ficheiro .env automaticamente
    ConfigModule.forRoot({ isGlobal: true }),
    
    // 2. Usa o ConfigService para injetar as variáveis
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DATABASE_HOST'),
        port: configService.get<number>('DATABASE_PORT'),
        username: configService.get<string>('DATABASE_USER'),
        password: configService.get<string>('DATABASE_PASSWORD'),
        database: configService.get<string>('DATABASE_NAME'),
        entities: [DeviceLog],
        synchronize: true,
      }),
    }),
  ],
  providers: [DevicesService],
})
export class AppModule {}