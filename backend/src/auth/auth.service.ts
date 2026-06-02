import { Injectable, ConflictException, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  hashPassword(password: string, salt: string): string {
    return crypto.createHmac('sha256', salt).update(password).digest('hex');
  }

  async generateTokens(userId: string, email: string) {
    const payload = { id: userId, email };
    
    const accessToken = this.jwtService.sign(payload, {
      secret: this.configService.get<string>('jwt.secret'),
      expiresIn: this.configService.get<string>('jwt.expiresIn'),
    });

    const refreshToken = this.jwtService.sign(
      { id: userId },
      {
        secret: this.configService.get<string>('jwt.refreshSecret'),
        expiresIn: this.configService.get<string>('jwt.refreshExpiresIn'),
      },
    );

    // Hash and store the refresh token
    const hashedRefreshToken = crypto.createHash('sha256').update(refreshToken).digest('hex');
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshToken: hashedRefreshToken },
    });

    return {
      accessToken,
      refreshToken,
    };
  }

  async register(dto: RegisterDto) {
    const email = dto.email.toLowerCase();
    const existing = await this.prisma.user.findUnique({
      where: { email },
    });
    if (existing) {
      throw new ConflictException('A user with this email address already exists.');
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hashedPassword = `${salt}:${this.hashPassword(dto.password, salt)}`;

    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        email,
        password: hashedPassword,
      },
    });

    // Seed mock data for the user
    await this.seedUserData(user.id);

    const tokens = await this.generateTokens(user.id, user.email);
    
    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
      ...tokens,
    };
  }

  async login(dto: LoginDto) {
    const email = dto.email.toLowerCase();
    const user = await this.prisma.user.findUnique({
      where: { email },
    });
    if (!user) {
      throw new UnauthorizedException('Invalid email address or password combination.');
    }

    const [salt, hash] = user.password.split(':');
    if (!salt || !hash || this.hashPassword(dto.password, salt) !== hash) {
      throw new UnauthorizedException('Invalid email address or password combination.');
    }

    const tokens = await this.generateTokens(user.id, user.email);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
      ...tokens,
    };
  }

  async refresh(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get<string>('jwt.refreshSecret'),
      });

      const user = await this.prisma.user.findUnique({
        where: { id: payload.id },
      });
      if (!user || !user.refreshToken) {
        throw new UnauthorizedException('Access denied. Invalid session.');
      }

      const hashedToken = crypto.createHash('sha256').update(refreshToken).digest('hex');
      if (user.refreshToken !== hashedToken) {
        throw new UnauthorizedException('Access denied. Session mismatch.');
      }

      const tokens = await this.generateTokens(user.id, user.email);

      return {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          createdAt: user.createdAt,
        },
        ...tokens,
      };
    } catch (e) {
      throw new UnauthorizedException('Session expired or invalid refresh token.');
    }
  }

  async logout(userId: string) {
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshToken: null },
    });
    return { success: true, message: 'Logged out successfully.' };
  }

  private async seedUserData(userId: string) {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    const seedIncomes = [
      {
        title: 'Monthly Salary Payment',
        amount: 4500,
        category: 'Salary',
        description: 'Corporate monthly direct deposit',
        date: new Date(currentYear, currentMonth, 1).toISOString().split('T')[0],
        userId,
      },
      {
        title: 'Consulting Project Wire',
        amount: 1200,
        category: 'Freelance',
        description: 'Web development design contract',
        date: new Date(currentYear, currentMonth - 1, 15).toISOString().split('T')[0],
        userId,
      },
      {
        title: 'Dividends & Stakes',
        amount: 350,
        category: 'Investment',
        description: 'Index fund quarterly payout',
        date: new Date(currentYear, currentMonth, 10).toISOString().split('T')[0],
        userId,
      },
      {
        title: 'E-commerce Business Income',
        amount: 820,
        category: 'Business',
        description: 'Stripe balance transfer from side shop',
        date: new Date(currentYear, currentMonth, 22).toISOString().split('T')[0],
        userId,
      },
    ];

    const seedExpenses = [
      {
        title: 'Apartment Rent',
        amount: 1600,
        category: 'Rent',
        description: 'Leasing fee',
        date: new Date(currentYear, currentMonth, 1).toISOString().split('T')[0],
        userId,
      },
      {
        title: 'Sustain Grocery Items',
        amount: 284.5,
        category: 'Food',
        description: 'Trader Joe replenishment run',
        date: new Date(currentYear, currentMonth, 4).toISOString().split('T')[0],
        userId,
      },
      {
        title: 'Coffee and Dining Out',
        amount: 72.8,
        category: 'Food',
        description: 'Bistro dinner sessions',
        date: new Date(currentYear, currentMonth, 11).toISOString().split('T')[0],
        userId,
      },
    ];

    await this.prisma.income.createMany({ data: seedIncomes });
    await this.prisma.expense.createMany({ data: seedExpenses });
  }
}
