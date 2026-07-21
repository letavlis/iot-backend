import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeviceLog } from './device-log.entity';

@Injectable()
export class DevicesService {
  constructor(
    @InjectRepository(DeviceLog)
    private logsRepository: Repository<DeviceLog>,
  ) {}

  async saveLog(deviceId: string, status: string) {
    const newLog = this.logsRepository.create({ deviceId, status });
    return await this.logsRepository.save(newLog);
  }
}