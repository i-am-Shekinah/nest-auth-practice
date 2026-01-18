import { PrismaService } from 'src/prisma/prisma.service';
import { LoggingService } from './../logging/logging.service';
import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';


@Injectable()
export class UsersService {
  constructor(
    private readonly logger: LoggingService,
    private readonly prisma: PrismaService
  ) {}

  async createUser(name: string, email: string, password: string, role: 'admin' | 'user' | 'guest') {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await this.prisma.user.create({
      data: { name, email, password: hashedPassword, role },
    })

    this.logger.log(`User created: ${JSON.stringify(user)}`);
    return user;
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  findAll() {
    return this.prisma.user.findMany();
  }
}
