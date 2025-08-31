import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { faker } from '@faker-js/faker';
import { hashSync } from 'bcrypt';
import { DataSource } from 'typeorm';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService, private dataSource: DataSource) { }

}
