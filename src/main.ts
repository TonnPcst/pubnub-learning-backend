import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe, VersioningType } from '@nestjs/common';
import { setupSwagger } from './common/swagger/swagger.config';

async function bootstrap() {
  const logger = new Logger('bootstrap');

  console.log('[ ===> STARTING APPLICATION <=== ]');
  console.log('Timestamp:', new Date().toISOString());
  console.log('Environment:', process.env.NODE_ENV);
  console.log('Port:', process.env.PORT);

  try {
    const app = await NestFactory.create(AppModule, {
      logger: ['error', 'warn', 'log', 'debug', 'verbose'],
      bufferLogs: false,
    });
    console.log('NestJS application created successfully');

    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        transformOptions: {
          enableImplicitConversion: true,
        },
      }),
    );
    console.log('Global filters and pipe configured successfully');

    // Enable API versioning
    app.enableVersioning({
      type: VersioningType.URI,
      prefix: 'api/v',
      defaultVersion: '1',
    });
    console.log('API versioning configured successfully');

    // CORS configuration
    app.enableCors({
      origin: '*',
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
      allowedHeaders: 'Content-Type, Accept',
      credentials: true,
    });
    console.log('CORS enabled successfully');

    // Swagger setup
    if (process.env.NODE_ENV === 'development') {
      setupSwagger(app);
    }

    const port = process.env.PORT || 3001;
    await app.listen(port, '0.0.0.0');

    const startupMessage = `🚀 Application successfully started on port ${port}`;
    const apiMessage = `📚 API documentation: http://localhost:${port}/api`;

    logger.log(startupMessage);
    logger.log(apiMessage);

    console.log('[ ===> START APPLICATION COMPLETED <=== ]');
    console.log(startupMessage);
    console.log(apiMessage);

    setInterval(() => {
      console.log(`[${new Date().toISOString()}] Application health check...`);
    }, 50000);
  } catch (error) {
    const errorMsg = 'Failed to start application.';
    console.error(errorMsg, error);
    logger.error(errorMsg, error.stack);
    process.exit(1);
  }
}
bootstrap();
