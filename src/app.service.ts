import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { seedMysql } from './seed/mysql.seed';
import { seedMongo } from './seed/mongo.seed';
import { Connection } from 'mongoose';
import { InjectConnection } from '@nestjs/mongoose';

@Injectable()
export class AppService implements OnApplicationBootstrap {
  constructor(private dataSource: DataSource, @InjectConnection() private mongoConnection: Connection) { }
  async onApplicationBootstrap() {
    await seedMysql(this.dataSource);
    await seedMongo(this.dataSource, this.mongoConnection);
  }
}
