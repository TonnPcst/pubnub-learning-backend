import { INestApplication } from '@nestjs/common';
import {
  DocumentBuilder,
  SwaggerCustomOptions,
  SwaggerModule,
} from '@nestjs/swagger';

export function setupSwagger(app: INestApplication): void {
  const options = new DocumentBuilder()
    .setTitle('')
    .addSecurity('apikey', {
      type: 'apiKey',
      name: 'apikey',
      in: 'header',
    })
    .addBearerAuth({
      description: 'Default JWT Authorization',
      type: 'http',
      in: 'headers',
      scheme: 'bearer',
      bearerFormat: 'JWT',
    })
    .addGlobalParameters({
      name: 'Accept-Language',
      in: 'header',
      required: true,
      schema: {
        type: 'string',
        example: 'en',
      },
      description: 'The preferred language of the client: en, th, la, zh',
    })
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, options);
  const customSiteTitle: SwaggerCustomOptions = {
    customSiteTitle: '',
    swaggerOptions: {
      docExpansion: 'list',
      filter: true,
      showRequestDuration: true,
    },
  };
  SwaggerModule.setup('api', app, document, customSiteTitle);
}
