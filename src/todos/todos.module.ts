/* eslint-disable @typescript-eslint/no-unused-vars */

import { TodosService } from './todos.service';
import { TodosController } from './todos.controller';

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Todo } from '../todo.entity';


@Module({
  imports: [
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'test123',
      entities: [Todo],
      synchronize: true,
    }),
    TodosModule,
  ],
})
export class TodosModule {}
