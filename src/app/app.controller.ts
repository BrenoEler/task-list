import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from '../app/app.service';

@Controller() // Manipular a rota inicial exp: "/api"
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();

  }

  @Get('/test')
  getTest() {
    return { ok: true, status: 'ACTIVE' };
  }

  @Post('/test')
  createTeste() { 
    return 'Rota post funcionando';
  }
}
