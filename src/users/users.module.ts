import { Module } from '@nestjs/common';

import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { LoggingModule } from 'src/logging/logging.module';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [LoggingModule, PrismaModule],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
