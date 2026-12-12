import { MeetingDto, MeetingStatus, meetingsService } from "@/proxy/meetings";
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
import { MeetingStatusText } from "@/helpers/enums";

const STATUS_TONES = { 0: "blue", 1: "green", 2: "amber", 3: "red" } as const;

export default function MeetingDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    entity: meeting,
    loading,
    error,
    refetch,
  } = useEntityDetails(id, (id) => meetingsService.get(id));

  if (loading) return <LoadingView label="Loading meeting..." />;
  if (!meeting || error) {
    return (
      <ErrorView message={error ?? "Meeting not found."} onRetry={refetch} />
    );
  }

  const name = meeting.name?.trim() || "Unnamed meeting";

  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        <ProfileCard
          name={name}
          status={enumLabel(MeetingStatus, meeting.status)}
          tone={toneFor(STATUS_TONES, meeting.status)}
          subtitle={meeting.location}
          description={meeting.description}
        />

        {(meeting.contact?.phone || meeting.contact?.email) && (
          <View className="flex-row gap-3 mt-4">
            {meeting.contact?.phone && (
              <QuickActionButton
                icon="call-outline"
                label="Call contact"
                onPress={() => openPhone(meeting.contact?.phone)}
              />
            )}
            {meeting.contact?.email && (
              <QuickActionButton
                icon="mail-outline"
                label="Email contact"
                variant="outline"
                onPress={() => openEmail(meeting.contact?.email)}
              />
            )}
          </View>
        )}

        <Section title="Meeting Information" icon="calendar-outline">
          <InfoRow icon="flag-outline" label="Status">
            <MeetingStatusText e={meeting.status ?? MeetingStatus.Planned} />
          </InfoRow>
          <InfoRow
            icon="time-outline"
            label="Start Time"
            value={formatDateTime(meeting.startTime)}
          />
          <InfoRow
            icon="time-outline"
            label="End Time"
            value={formatDateTime(meeting.endTime)}
          />
          <InfoRow
            icon="location-outline"
            label="Location"
            value={meeting.location}
          />
        </Section>

        <RelatedSection
          items={[
            {
              icon: "business-outline",
              label: "Account",
              value: meeting.account?.name,
            },
            {
              icon: "person-outline",
              label: "Contact",
              value: meeting.contact ? personName(meeting.contact) : undefined,
            },
            {
              icon: "briefcase-outline",
              label: "Opportunity",
              value: meeting.opportunity?.name,
            },
            {
              icon: "funnel-outline",
              label: "Lead",
              value: meeting.lead ? personName(meeting.lead) : undefined,
            },
          ]}
        />

        <AuditSection entity={meeting as MeetingDto} />
      </ScrollView>
    </View>
  );
}
