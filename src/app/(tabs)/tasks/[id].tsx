import { TaskDto, TaskPriority, tasksService, TaskStatus } from "@/proxy/tasks";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import {
  AuditSection,
  ErrorView,
  InfoRow,
  LoadingView,
  openEmail,
  openPhone,
  ProfileCard,
  QuickActionButton,
  RelatedSection,
  Section,
  toneFor,
  useEntityDetails,
} from "@/helpers/DetailsUI";
import { enumLabel, formatDateTime, personName } from "@/helpers/format";
import { TaskPriorityText, TaskStatusText } from "@/helpers/enums";

const STATUS_TONES = {
  0: "slate",
  1: "blue",
  2: "green",
  3: "amber",
  4: "red",
} as const;

export default function TaskDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    entity: task,
    loading,
    error,
    refetch,
  } = useEntityDetails(id, (id) => tasksService.get(id));

  if (loading) return <LoadingView label="Loading task..." />;
  if (!task || error) {
    return <ErrorView message={error ?? "Task not found."} onRetry={refetch} />;
  }

  const name = task.name?.trim() || "Unnamed task";

  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        <ProfileCard
          name={name}
          status={enumLabel(TaskStatus, task.status)}
          tone={toneFor(STATUS_TONES, task.status)}
          subtitle={`Priority: ${enumLabel(TaskPriority, task.priority)}`}
          description={task.description}
        />

        {(task.contact?.phone || task.contact?.email) && (
          <View className="flex-row gap-3 mt-4">
            {task.contact?.phone && (
              <QuickActionButton
                icon="call-outline"
                label="Call contact"
                onPress={() => openPhone(task.contact?.phone)}
              />
            )}
            {task.contact?.email && (
              <QuickActionButton
                icon="mail-outline"
                label="Email contact"
                variant="outline"
                onPress={() => openEmail(task.contact?.email)}
              />
            )}
          </View>
        )}

        <Section title="Task Information" icon="checkbox-outline">
          <InfoRow icon="flag-outline" label="Status">
            <TaskStatusText e={task.status ?? TaskStatus.NotStarted} />
          </InfoRow>
          <InfoRow icon="alert-circle-outline" label="Priority">
            <TaskPriorityText e={task.priority ?? TaskPriority.Normal} />
          </InfoRow>
          <InfoRow
            icon="time-outline"
            label="Start Time"
            value={formatDateTime(task.startTime)}
          />
          <InfoRow
            icon="time-outline"
            label="End Time"
            value={formatDateTime(task.endTime)}
          />
          <InfoRow
            icon="checkmark-done-outline"
            label="Completed At"
            value={formatDateTime(task.completedAt)}
          />
        </Section>

        <RelatedSection
          items={[
            {
              icon: "business-outline",
              label: "Account",
              value: task.account?.name,
            },
            {
              icon: "person-outline",
              label: "Contact",
              value: task.contact ? personName(task.contact) : undefined,
            },
            {
              icon: "briefcase-outline",
              label: "Opportunity",
              value: task.opportunity?.name,
            },
            {
              icon: "funnel-outline",
              label: "Lead",
              value: task.lead ? personName(task.lead) : undefined,
            },
          ]}
        />

        <AuditSection entity={task as TaskDto} />
      </ScrollView>
    </View>
  );
}
