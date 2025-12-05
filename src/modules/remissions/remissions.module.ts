import { Module } from '@nestjs/common';
import { RemissionsService } from './remissions.service';
import { RemissionsController } from './remissions.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Remission } from './entities/remission.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Remission])],
  controllers: [RemissionsController],
  providers: [RemissionsService]
})
export class RemissionsModule {}
