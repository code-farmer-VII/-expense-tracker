import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import * as crypto from 'crypto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  hashPassword(password: string, salt: string): string {
    return crypto.createHmac('sha256', salt).update(password).digest('hex');
  }

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });
    if (!user) {
      throw new NotFoundException('User profile not found.');
    }
    const { password: _, refreshToken: __, ...secureUser } = user;
    return secureUser;
  }

  async update(id: string, dto: UpdateProfileDto) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });
    if (!user) {
      throw new NotFoundException('User account not found.');
    }

    const data: any = {};

    if (dto.name) {
      data.name = dto.name;
    }

    if (dto.email) {
      const email = dto.email.toLowerCase();
      if (email !== user.email) {
        const conflict = await this.prisma.user.findUnique({
          where: { email },
        });
        if (conflict) {
          throw new ConflictException('Email address is already in use by another account.');
        }
        data.email = email;
      }
    }

    if (dto.password) {
      const salt = crypto.randomBytes(16).toString('hex');
      const hashed = this.hashPassword(dto.password, salt);
      data.password = `${salt}:${hashed}`;
    }

    const updatedUser = await this.prisma.user.update({
      where: { id },
      data,
    });

    const { password: _, refreshToken: __, ...secureUser } = updatedUser;
    return secureUser;
  }
}
