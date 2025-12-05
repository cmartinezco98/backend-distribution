import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RemissionsModule } from './modules/remissions/remissions.module';

@Module({
  imports: [
     TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'Mart07325s@',
      database: 'distribution',
      synchronize: true,
      autoLoadEntities:true
    }),RemissionsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
