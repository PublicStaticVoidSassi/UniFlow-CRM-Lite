import {
  CallDirection,
  CallDto,
  CallStatus,
  callsService,
} from "@/proxy/calls";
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
import { CallDirectionText, CallStatusText } from "@/helpers/enums";

const STATUS_TONES = { 0: "blue", 1: "green", 2: "amber", 3: "red" } as const;

export default function CallDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    entity: call,
    loading,
    error,
    refetch,
  } = useEntityDetails(id, (id) => callsService.get(id));

  if (loading) return <LoadingView label="Loading call..." />;
  if (!call || error) {
    return <ErrorView message={error ?? "Call not found."} onRetry={refetch} />;
  }

  const name = call.name?.trim() || call.phoneNumber || "Unnamed call";

  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        <ProfileCard
          name={name}
          status={enumLabel(CallStatus, call.status)}
          tone={toneFor(STATUS_TONES, call.status)}
          subtitle={enumLabel(CallDirection, call.direction)}
          description={call.description}
        />

        {(call.phoneNumber || call.contact?.email) && (
          <View className="flex-row gap-3 mt-4">
            {call.phoneNumber && (
              <QuickActionButton
                icon="call-outline"
                label="Call back"
                onPress={() => openPhone(call.phoneNumber)}
              />
            )}
            {call.contact?.email && (
              <QuickActionButton
                icon="mail-outline"
                label="Email contact"
                variant="outline"
                onPress={() => openEmail(call.contact?.email)}
              />
            )}
          </View>
        )}

        <Section title="Call Information" icon="call-outline">
          <InfoRow
            icon="call-outline"
            label="Phone Number"
            value={call.phoneNumber}
            onPress={
              call.phoneNumber ? () => openPhone(call.phoneNumber) : undefined
            }
          />
          <InfoRow icon="flag-outline" label="Status">
            <CallStatusText e={call.status ?? CallStatus.Planned} />
          </InfoRow>
          <InfoRow icon="swap-horizontal-outline" label="Direction">
            <CallDirectionText e={call.direction ?? CallDirection.Outbound} />
          </InfoRow>
          <InfoRow
            icon="time-outline"
            label="Start Time"
            value={formatDateTime(call.startTime)}
          />
          <InfoRow
            icon="time-outline"
            label="End Time"
            value={formatDateTime(call.endTime)}
          />
          <InfoRow
            icon="hourglass-outline"
            label="Duration"
            value={
              call.duration === null || call.duration === undefined
                ? undefined
                : String(call.duration)
            }
          />
        </Section>

        <RelatedSection
          items={[
            {
              icon: "business-outline",
              label: "Account",
              value: call.account?.name,
            },
            {
              icon: "person-outline",
              label: "Contact",
              value: call.contact ? personName(call.contact) : undefined,
            },
            {
              icon: "briefcase-outline",
              label: "Opportunity",
              value: call.opportunity?.name,
            },
            {
              icon: "funnel-outline",
              label: "Lead",
              value: call.lead ? personName(call.lead) : undefined,
            },
          ]}
        />

        <AuditSection entity={call as CallDto} />
      </ScrollView>
    </View>
  );
}
