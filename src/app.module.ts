import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DeviceLog } from './devices/device-log.entity';
import { DevicesModule } from './devices/devices.module'; // 1. Importamos o seu novo módulo!

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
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
    
    // 2. Avisamos ao aplicativo principal que o módulo de dispositivos existe
    DevicesModule, 
  ],
  // 3. Deixamos as listas abaixo vazias (ou apenas com AppController se preferir)
  // O erro aconteceu porque o terminal colocou o DevicesService aqui dentro sem querer.
  controllers: [],
  providers: [],
})
export class AppModule {}