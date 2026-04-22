import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from '../app/app.service';
import { TasksModule } from '../tasks/tasks.module';
@Module({
  imports: [TasksModule],
  controllers: [AppController],
  providers: [AppService],
  exports: [],
})
export class AppModule {}
