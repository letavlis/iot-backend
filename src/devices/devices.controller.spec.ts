import { Controller, Post, Body } from '@nestjs/common';

@Controller('devices')
export class DevicesController {
  
  @Post('log')
  async receiveLog(@Body() body: { deviceId: string, status: string }) {
    console.log('Dados recebidos do ESP32:', body);
    
    // Aqui, em breve, vamos salvar no banco de dados com o seu DeviceLog entity!
    return { message: 'Dados recebidos com sucesso!' };
  }
}
