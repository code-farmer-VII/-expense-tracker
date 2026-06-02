import { registerAs } from '@nestjs/config';

export default registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET || 'expense_tracker_secret_super_key_2026',
  refreshSecret: process.env.JWT_REFRESH_SECRET || 'expense_tracker_refresh_secret_super_key_2026',
  expiresIn: process.env.JWT_EXPIRATION || '15m',
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRATION || '7d',
}));
