import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

export interface TaskDto {
  name: string;
  description: string;
}

@Controller('tasks') //? Parte sempre de /tasks de acordo com o que e passado no controller.
export class TasksController {
  constructor(private readonly taskService: TasksService) {}
  @Get() //Decorator
  findAllTasks(@Query('limit') limit: string) {
    console.log(limit);
    return this.taskService.findAll();
  }

  @Get(':id')
  findOneTasks(@Param('id', ParseIntPipe) id: number) {
    
    return this.taskService.findOne(id);
  }

  @Post('')
  createTask(@Body() createTaskDto: CreateTaskDto) {
    console.log(createTaskDto);
    return this.taskService.create(createTaskDto);
  }

  @Patch(':id')
  updateTask(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
  ) {
    console.log('ID: ', id);
    console.log('Body: ', updateTaskDto);

    return this.taskService.update(id, updateTaskDto);
  }

  @Delete(':id')
  deleteTask(@Param('id', ParseIntPipe) id: number) {
    return this.taskService.delete(id);
  }
}
