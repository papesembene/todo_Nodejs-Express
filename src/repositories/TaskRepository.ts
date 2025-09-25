import { PrismaClient } from '@prisma/client';
import { type IRepository } from './Irepository.js';
import { type Task, type CreateTaskDTO, type UpdateTaskDTO } from '../types/task.types.js';

export class TaskRepository implements IRepository<Task> {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  async findAll(): Promise<Task[]> {
    // renvoie directement les objets (image/file sont des string | null si schema ok)
    return this.prisma.task.findMany({
      orderBy: [{ completed: 'asc' }, { createdAt: 'asc' }]
    });
  }

  async findById(id: number): Promise<Task | null> {
    return this.prisma.task.findUnique({
       where: { id },
       include:{
        user:true
       }
       });
  }

  async create(data: CreateTaskDTO & { userId: number }): Promise<Task> {
    const created = await this.prisma.task.create({
      data: {
        title: data.title,
        description: data.description ?? null,
        completed: false,
        image: data.image ?? null, // string | null
        file: data.file ?? null,   // string | null
          vocal: data.vocal ?? null,
        user: { connect: { id: data.userId } },
        
        
      }
      
    });
    return created;
  }

  async update(id: number, data: UpdateTaskDTO): Promise<Task> {
    const updated = await this.prisma.task.update({
      where: { id },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.completed !== undefined && { completed: data.completed }),
        ...(data.image !== undefined && { image: data.image }), // string | null | undefined
        ...(data.file !== undefined && { file: data.file }),
         ...(data.vocal !== undefined && { vocal: data.vocal }),
      }
    });
    return updated;
  }

  async delete(id: number): Promise<void> {
    await this.prisma.task.delete({ where: { id } });
  }
}
