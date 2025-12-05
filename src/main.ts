import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // await app.listen(process.env.PORT ?? 1803);

  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true
  }));

    // Enable CORS for all origins
  app.enableCors({
    origin: '*', // permite cualquier dominio
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: false, // si no usas cookies o headers de auth
  });


  const globalPrefix = 'api-distribution';
  const logger = new Logger('API-DISTRIBUTION');
  app.setGlobalPrefix(globalPrefix);
  const port = process.env.PORT || 1804;
  await app.listen(port);
  logger.log(`API-DISTRIBUTION is running on: http://localhost:${port}/${globalPrefix}`);
}
bootstrap().catch(err => {
  console.error('Error al iniciar la aplicación:', err);
});
