/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { Timestamp } from 'typeorm/browser';

@Entity()
export class Todo {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  timestamp: Timestamp;

}
