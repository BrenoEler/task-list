import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}
  private tasks: Task[] = [
    {
      id: 1,
      name: 'Seguir o BrenoDev',
      description: 'Aprendendo nestJS do 0',
      completed: true,
    },
  ];

  async findAll() {
    const allTasks = await this.prisma.task.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    return allTasks;
  }

  async findOne(id: number) {
    // const consult = this.tasks.find((i) => i.id === id);

    // if (!consult) {
    //   console.log('Tarefa não enconstrada');
    //   return { message: 'Tarefa não encontrada' };
    // }

    // return consult;

    const task = await this.prisma.task.findFirst({
      where: {
        id: id,
      },
    });

    if (task?.name) {
      return task;
    }

    throw new HttpException('Tarega não foi encontrada', HttpStatus.NOT_FOUND);
  }

  async create(createTaskDto: CreateTaskDto) {
    const createTask = await this.prisma.task.create({
      data: {
        completed: false,
        name: createTaskDto.name,
        description: createTaskDto.description,
      },
    });

    return [{ message: 'Task criada com sucesso!' }, createTask];
    // const newID = this.tasks.length + 1;

    // const newTask = {
    //   id: newID,
    //   ...createTaskDto,
    //   completed: false,
    // };

    // this.tasks.push(newTask);

    // return newTask;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto) {
    const updateTask = await this.prisma.task.update({
      data: {
        completed: updateTaskDto.completed,
        name: updateTaskDto.name,
        description: updateTaskDto.description,
      },
      where: {
        id: id,
      },
    });

    return [{ message: 'Task atualizada com sucesso!' }, updateTask];

    // const taskIndex = this.tasks.findIndex((i) => i.id === id);

    // if (taskIndex >= 0) {
    //   const taskItem = this.tasks[taskIndex];
    //   this.tasks[taskIndex] = {
    //     ...taskItem,
    //     ...updateTaskDto,
    //   };

    //   return taskItem;
    // }
  }

  async delete(id: number) {
    try {
      const deleteTasks = await this.prisma.task.delete({
        where: { id: id },
      });

      return [{ message: 'Task deletado com sucesso!' }, deleteTasks];
    } catch (err: any) {
      console.log(err);
    }

    // const taskIndex = this.tasks.findIndex((i) => i.id === id);

    // if (taskIndex < 0) {
    //   throw new HttpException('Essa tarefa não existe', HttpStatus.NOT_FOUND);
    // }

    // this.tasks.splice(taskIndex, 1);

    // return {
    //   message: 'Tarefa excluida com sucesso!',
    // };
  }
}
