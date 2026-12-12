import { TasksService, UniFlowCrmTasksTaskDto as TaskDto } from "@/_api";
import type { PagedResultDto } from "../abp";

interface TaskQueryDto {
  filter?: string;
  Sorting?: string;
  SkipCount?: number;
  MaxResultCount?: number;
}

enum TaskStatus {
  NotStarted = 0,
  InProgress = 1,
  Completed = 2,
  Deferred = 3,
  Cancelled = 4,
}

enum TaskPriority {
  Low = 0,
  Normal = 1,
  High = 2,
  Urgent = 3,
}

class tasksService {
  public static async get(id: string): Promise<TaskDto> {
    const data = await TasksService.get({ id });
    if (typeof data == "undefined") {
      throw new Error("Proxy Error");
    }
    return data as unknown as TaskDto;
  }
  public static async getList(
    query: TaskQueryDto,
  ): Promise<PagedResultDto<TaskDto>> {
    return (await TasksService.getList(
      query,
    )) as unknown as PagedResultDto<TaskDto>;
  }
}

export { TaskDto, TaskPriority, tasksService, TaskStatus };
