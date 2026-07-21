import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

// O decorator @Entity() avisa ao TypeORM: "Transforme esta classe em uma tabela no PostgreSQL"
@Entity('device_logs')
export class DeviceLog {
  
  // @PrimaryGeneratedColumn() cria o famoso campo 'ID' que se auto-incrementa (1, 2, 3...)
  @PrimaryGeneratedColumn()
  id!: number;

  // @Column() cria uma coluna normal. Aqui guardamos o nome ou o ID físico do ESP32
  @Column()
  deviceId!: string;

  // Aqui guardamos o estado que o cubo nos enviou (ex: "FOCO", "PAUSA")
  @Column()
  status!: string;

  // @CreateDateColumn() é um superpoder do TypeORM. 
  // Ele preenche a data e a hora automaticamente no exato milissegundo em que o dado entra no banco!
  @CreateDateColumn()
  criadoEm!: Date;
}