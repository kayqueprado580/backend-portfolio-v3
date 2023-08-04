import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { PrismaService } from './database/prisma.service';
import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';
import * as bodyParser from 'body-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuração do CORS para permitir "localhost"
  // const configService = app.get(ConfigService);
  // const allowedOrigins: string[] = [configService.get('ALLOWED_ORIGIN', 'http://localhost:3000')];
  const corsOptions: CorsOptions = {
    origin: true,
    // origin: allowedOrigins,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Authorization',
    credentials: true,
    preflightContinue: false,
    optionsSuccessStatus: 204,
  };
  app.enableCors(corsOptions);
  app.setGlobalPrefix('v1');
  app.useGlobalPipes(new ValidationPipe());

  // Aumente o limite de tamanho do payload para 50MB (ou o valor desejado)
  app.use(bodyParser.json({ limit: '50mb' }));
  app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

  const prismaService = app.get(PrismaService);
  await prismaService.enableShutdownHooks(app)

  // await app.listen(3333);
  await app.listen(process.env.PORT || 3333, () => {
    console.log(`DOOR: ${process.env.PORT}`)
    console.log('HTTP server running...')
  })
}
bootstrap();
