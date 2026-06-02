import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('app.port') || 5000;

  // Enable Cross-Origin Resource Sharing (CORS) for Frontend interactions
  app.enableCors({
    origin: true, // Allow all origins for development (can be locked down in production)
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Apply Global Filters and Validation Pipes
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Automatically strip non-whitelisted request payload properties
      transform: true, // Automatically transform payloads to match typed DTO classes
    }),
  );

  // Configure Swagger Documentation at /api/docs
  const config = new DocumentBuilder()
    .setTitle('Expense Tracker API')
    .setDescription('Production-ready API for managing personal finance transactions.')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  console.log(`Swagger docs initialized at: http://localhost:${port}/api/docs`);

  await app.listen(port);
  console.log(`Expense Tracker server successfully running on: http://localhost:${port}`);
}
bootstrap();
