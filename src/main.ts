import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { ValidationPipe } from '@nestjs/common';

/*
 - `src/app.module.ts`: Modules principal do aplicativo.
 - `src/app.controller.ts`: Define rotas e lida com requisicoes.
 - `src/app.service.ts`: Contem a logica do negocio separado do controlador.
*/

//Arquivo de inicializacao do projeto.
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //Se true ele remove as chaves que não estão no dto;
      transform: false, //Tentar transformar tipo de dados.
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
