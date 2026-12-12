import { LeadDto, LeadSource, LeadStatus, leadsService } from "@/proxy/leads";
import { useLocalSearchParams } from "expo-router";
import { Alert, ScrollView, View } from "react-native";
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
import { enumLabel, personName } from "@/helpers/format";
import { LeadSourceText } from "@/helpers/enums";

const STATUS_TONES = {
  0: "blue",
  1: "green",
  2: "amber",
  3: "purple",
  4: "slate",
  5: "red",
} as const;

export default function LeadDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    entity: lead,
    loading,
    error,
    refetch,
  } = useEntityDetails(id, (id) => leadsService.get(id));

  const qualifyLead = async (lead: LeadDto) => {
    try {
      await leadsService.qualify(lead.id!);
    } catch {
      Alert.alert("something went wrong");
    } finally {
      refetch();
    }
  };

  const convertLead = async (lead: LeadDto) => {
    try {
      await leadsService.convert(lead.id!);
    } catch {
      Alert.alert("something went wrong");
    } finally {
      refetch();
    }
  };

  if (loading) return <LoadingView label="Loading lead..." />;
  if (!lead || error) {
    return <ErrorView message={error ?? "Lead not found."} onRetry={refetch} />;
  }

  const fullName = personName(lead, "Unnamed Lead");
  const status = lead.status as number | undefined;
  const canQualify =
    status !== LeadStatus.Qualified && status !== LeadStatus.Converted;
  const canConvert = status === LeadStatus.Qualified;

  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        <ProfileCard
          name={fullName}
          status={enumLabel(LeadStatus, lead.status)}
          tone={toneFor(STATUS_TONES, lead.status)}
          description={lead.description}
        />

        {(lead.phone || lead.email) && (
          <View className="flex-row gap-3 mt-4">
            {lead.phone && (
              <QuickActionButton
                icon="call-outline"
                label="Call"
                onPress={() => openPhone(lead.phone)}
              />
            )}
            {lead.email && (
              <QuickActionButton
                icon="mail-outline"
                label="Email"
                variant="outline"
                onPress={() => openEmail(lead.email)}
              />
            )}
          </View>
        )}

        {(canQualify || canConvert) && (
          <View className="flex-row gap-3 mt-3">
            {canQualify && (
              <QuickActionButton
                icon="checkmark-circle-outline"
                label="Qualify"
                variant="outline"
                onPress={() => qualifyLead(lead)}
              />
            )}
            {canConvert && (
              <QuickActionButton
                icon="git-merge-outline"
                label="Convert"
                onPress={() => convertLead(lead)}
              />
            )}
          </View>
        )}

        <Section title="Contact Information" icon="person-outline">
          <InfoRow
            icon="call-outline"
            label="Phone Number"
            value={lead.phone}
            onPress={lead.phone ? () => openPhone(lead.phone) : undefined}
          />
          <InfoRow
            icon="mail-outline"
            label="Email Address"
            value={lead.email}
            onPress={lead.email ? () => openEmail(lead.email) : undefined}
          />
        </Section>

        <Section title="Lead Information" icon="briefcase-outline">
          <InfoRow icon="flag-outline" label="Lead Source">
            <LeadSourceText e={lead.source ?? LeadSource.Unset} />
          </InfoRow>
          <InfoRow
            icon="person-outline"
            label="Assigned To"
            value={lead.owner?.userName}
          />
        </Section>

        <RelatedSection
          items={[
            {
              icon: "business-outline",
              label: "Account",
              value: lead.account?.name,
            },
            {
              icon: "megaphone-outline",
              label: "Campaign ID",
              value: lead.campaignId,
            },
          ]}
        />

        <AuditSection entity={lead as LeadDto} />
      </ScrollView>
    </View>
  );
}
