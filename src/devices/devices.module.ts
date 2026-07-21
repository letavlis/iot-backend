import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DevicesController } from './devices.controller';
import { DevicesService } from './devices.service';
import { DeviceLog } from './device-log.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DeviceLog])],
  controllers: [DevicesController],
  providers: [DevicesService],
})
export class DevicesModule {}