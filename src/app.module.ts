import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    // Aqui nós iniciamos a conexão com o banco de dados PostgreSQL
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost', // O Docker está rodando na nossa própria máquina local
      port: 5432, // A porta padrão que abrimos no comando do Docker
      username: 'postgres', // O usuário que definimos
      password: 'senha_segura_123', // A senha que definimos
      database: 'iot_db', // O nome do banco
      
      // Essa opção faz o TypeORM procurar automaticamente pelas nossas futuras tabelas (Entities)
      autoLoadEntities: true, 
      
      // SINCRONIZAÇÃO: Cria as tabelas automaticamente no banco de dados. 
      // (Aviso: Use 'true' apenas em ambiente de desenvolvimento, nunca em produção!)
      synchronize: true, 
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}