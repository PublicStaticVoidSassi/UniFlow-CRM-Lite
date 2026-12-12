import { Pfp } from "@/components/pfp";
import { TaskDto, TaskPriority, tasksService, TaskStatus } from "@/proxy/tasks";
import { router } from "expo-router";
import { EntityColumn, EntityListScreen } from "@/helpers/EntityListScreen";
import { enumLabel, formatDateTime, personName } from "@/helpers/format";

const displayName = (entity: TaskDto) => entity.name?.trim() || "Unnamed task";

const COLUMNS: EntityColumn<TaskDto>[] = [
  {
    key: "pfp",
    label: "",
    width: 70,
    render: (entity) => <Pfp name={displayName(entity)} />,
  },
  { key: "name", label: "Name", width: 220 },
  {
    key: "status",
    label: "Status",
    width: 130,
    pill: true,
    render: (entity) => enumLabel(TaskStatus, entity.status),
  },
  {
    key: "priority",
    label: "Priority",
    width: 110,
    render: (entity) => enumLabel(TaskPriority, entity.priority),
  },
  {
    key: "startTime",
    label: "Start time",
    width: 170,
    render: (entity) => formatDateTime(entity.startTime),
  },
  {
    key: "endTime",
    label: "End time",
    width: 170,
    render: (entity) => formatDateTime(entity.endTime),
  },
  {
    key: "completedAt",
    label: "Completed at",
    width: 170,
    render: (entity) => formatDateTime(entity.completedAt),
  },
  {
    key: "contact",
    label: "Contact",
    width: 160,
    render: (entity) => (entity.contact ? personName(entity.contact) : "—"),
  },
];

export default function TasksScreen() {
  return (
    <EntityListScreen<TaskDto>
      title="Tasks"
      subtitle="Stay on top of your to-dos"
      placeholder="Search tasks..."
      itemLabel="task"
      columns={COLUMNS}
      fetchPage={(query) =>
        tasksService.getList({
          SkipCount: query.SkipCount,
          MaxResultCount: query.MaxResultCount,
          filter: query.filter,
          Sorting: "",
        })
      }
      openDetails={(entity) =>
        router.push({
          pathname: "/(tabs)/tasks/[id]",
          params: { id: entity.id!.toString() },
        })
      }
      getKey={(entity, index) => entity.id ?? index}
      getDisplayName={displayName}
      getPhone={(entity) => entity.contact?.phone}
      errorMessage="Couldn't fetch tasks. please check your internet"
    />
  );
}
