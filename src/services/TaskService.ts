import { TaskRepository } from '../repositories/TaskRepository.js';
import { TaskPermissionRepository } from '../repositories/TaskPermissionRepository.js';
import { type Task, type CreateTaskDTO, type UpdateTaskDTO } from '../types/task.types.js';

export class TaskService {
  private taskRepository: TaskRepository;
  private permissionRepo: TaskPermissionRepository;

  constructor() {
    this.taskRepository = new TaskRepository();
    this.permissionRepo = new TaskPermissionRepository();
  }

  // --- READ ---
  async getAllTasks(): Promise<Task[]> {
    return this.taskRepository.findAll();
  }

  async getTaskById(id: number): Promise<Task | null> {
    return this.taskRepository.findById(id);
  }

  // --- CREATE ---
  async createTask(userId: number, data: CreateTaskDTO): Promise<Task> {
  return this.taskRepository.create({ ...data, userId } as any);
}


  // --- UPDATE --->
  async updateTask(id: number, userId: number, data: UpdateTaskDTO): Promise<Task> {
  const existing = await this.taskRepository.findById(id);
  if (!existing) throw Object.assign(new Error('Task not found'), { status: 404 });

  const isOwner = (existing as any).userId === userId;
  const hasPermission = await this.permissionRepo.userCanEdit(id, userId);
  if (!isOwner && !hasPermission) {
    throw Object.assign(new Error("Vous n'avez pas l'autorisation de modifier cette tâche"), { status: 403 });
  }

  return this.taskRepository.update(id, data);
}


  // --- DELETE ---
  async deleteTask(id: number, userId: number): Promise<void> {
    const existing = await this.taskRepository.findById(id);
    if (!existing) throw Object.assign(new Error('Task not found'), { status: 404 });

    const isOwner = (existing as any).userId === userId;
    const hasPermission = await this.permissionRepo.userCanDelete(id, userId);

    if (!isOwner && !hasPermission) {
      throw Object.assign(new Error("Vous n'avez pas l'autorisation de supprimer cette tâche"), { status: 403 });
    }

    // ✅ Supprimer d'abord toutes les permissions liées
    await this.permissionRepo.deleteByTaskId(id);

    // ✅ Supprimer ensuite la tâche
    await this.taskRepository.delete(id);
  }

  // --- SHARE / PERMISSIONS ---
  async grantPermission(
    taskId: number,
    ownerId: number,
    targetUserId: number,
    canEdit: boolean,
    canDelete: boolean
  ) {
    const task = await this.taskRepository.findById(taskId);
    if (!task) throw Object.assign(new Error('Task not found'), { status: 404 });

    if ((task as any).userId !== ownerId) {
      throw Object.assign(new Error('Seul le créateur peut attribuer des droits'), { status: 403 });
    }

    return this.permissionRepo.grantPermission(taskId, targetUserId, canEdit, canDelete);
  }
}
