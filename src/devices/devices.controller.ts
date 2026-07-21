import { Controller, Post, Body } from '@nestjs/common';
import { DevicesService } from './devices.service';

@Controller('devices')
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  @Post('log')
  async receiveLog(@Body() body: { deviceId: string, status: string }) {
    await this.devicesService.saveLog(body.deviceId, body.status);
    return { message: 'Dados gravados no Postgres com sucesso!' };
  }
}