import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { Client } from './entities/client.entity';
import { Project } from './entities/project.entity';
import { Vendor } from './entities/vendor.entity';
import { Match } from './entities/match.entity';
import { ResearchController } from './controllers/research.controller';
import { ResearchService } from './services/research.service';
import { Research, ResearchSchema } from './documents/research.document';
import { ProjectController } from './controllers/project.controller';
import { AnalyticsController } from './controllers/analytics.controller';
import { AnalyticsService } from './services/analytics.service';
import { MockSMTPService } from './services/mockSMTP.service';
import { ScheduleModule } from '@nestjs/schedule';
import { ScheduleService } from './services/schedule.service';
import { AuthService } from './services/auth.service';
import { AuthController } from './controllers/auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { ClientService } from './services/client.service';
import { ProjectService } from './services/project.service';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: "2d" }
    }),
    ScheduleModule.forRoot(),
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: "mysql",
      host: process.env.MYSQL_HOST,
      port: process.env.MYSQL_PORT as (number | undefined),
      username: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DB,
      entities: [Client, Project, Vendor, Match],
      synchronize: false
    }),
    MongooseModule.forRoot(`mongodb://${process.env.MONGO_HOST}/${process.env.MONGO_DB}`),
    MongooseModule.forFeature([{ name: Research.name, schema: ResearchSchema }])
  ],
  controllers: [AppController, ResearchController, ProjectController, AnalyticsController, AuthController],
  providers: [AppService, ResearchService, ProjectService, AnalyticsService, MockSMTPService, ScheduleService, ClientService, AuthService],
})
export class AppModule { }
