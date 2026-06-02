import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Unauthenticated. Authorized token is empty.');
    }
    const token = authHeader.split(' ')[1];
    const userPayload = this.authService.verifyToken(token);
    if (!userPayload) {
      throw new UnauthorizedException('Invalid or expired credentials.');
    }
    request.user = userPayload;
    return true;
  }
}
export interface AuthenticatedUser {
  id: string;
  email: string;
}
