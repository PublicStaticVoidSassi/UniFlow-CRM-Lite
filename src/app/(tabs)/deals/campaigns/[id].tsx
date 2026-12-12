import {
  CampaignDto,
  CampaignStatus,
  campaignsService,
} from "@/proxy/campaigns";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import {
  AuditSection,
  ErrorView,
  InfoRow,
  LoadingView,
  ProfileCard,
  Section,
  toneFor,
  useEntityDetails,
} from "@/helpers/DetailsUI";
import { enumLabel, formatDate, formatMoney } from "@/helpers/format";
import { CampaignStatusText } from "@/helpers/enums";

const STATUS_TONES = {
  1: "blue",
  2: "green",
  3: "slate",
  4: "purple",
} as const;

export default function CampaignDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    entity: campaign,
    loading,
    error,
    refetch,
  } = useEntityDetails(id, (id) => campaignsService.get(id));

  if (loading) return <LoadingView label="Loading campaign..." />;
  if (!campaign || error) {
    return (
      <ErrorView message={error ?? "Campaign not found."} onRetry={refetch} />
    );
  }

  const name = campaign.name?.trim() || "Unnamed campaign";

  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        <ProfileCard
          name={name}
          status={enumLabel(CampaignStatus, campaign.status)}
          tone={toneFor(STATUS_TONES, campaign.status)}
          subtitle={`${formatDate(campaign.startDate)} → ${formatDate(campaign.endDate)}`}
          description={campaign.description}
        />

        <Section title="Campaign Information" icon="megaphone-outline">
          <InfoRow icon="flag-outline" label="Status">
            <CampaignStatusText e={campaign.status ?? CampaignStatus.Planned} />
          </InfoRow>
          <InfoRow
            icon="calendar-outline"
            label="Start Date"
            value={formatDate(campaign.startDate)}
          />
          <InfoRow
            icon="calendar-outline"
            label="End Date"
            value={formatDate(campaign.endDate)}
          />
          <InfoRow
            icon="person-outline"
            label="Assigned To"
            value={campaign.assignedTo}
          />
        </Section>

        <Section title="Budget" icon="cash-outline">
          <InfoRow
            icon="wallet-outline"
            label="Budget"
            value={formatMoney(campaign.budgetValue, campaign.budgetCurrency)}
          />
          <InfoRow
            icon="trending-down-outline"
            label="Cost So Far"
            value={formatMoney(
              campaign.costSoFarValue,
              campaign.costSoFarCurrency,
            )}
          />
        </Section>

        <Section title="Expected Results" icon="stats-chart-outline">
          <InfoRow
            icon="business-outline"
            label="Accounts"
            value={String(campaign.expectedAccounts ?? 0)}
          />
          <InfoRow
            icon="funnel-outline"
            label="Leads"
            value={String(campaign.expectedLeads ?? 0)}
          />
          <InfoRow
            icon="people-outline"
            label="Contacts"
            value={String(campaign.expectedContacts ?? 0)}
          />
          <InfoRow
            icon="briefcase-outline"
            label="Opportunities"
            value={String(campaign.expectedOpportunities ?? 0)}
          />
        </Section>

        <Section title="Reached Results" icon="trophy-outline">
          <InfoRow
            icon="business-outline"
            label="Accounts"
            value={String(campaign.reachedAccounts ?? 0)}
          />
          <InfoRow
            icon="funnel-outline"
            label="Leads"
            value={String(campaign.reachedLeads ?? 0)}
          />
          <InfoRow
            icon="people-outline"
            label="Contacts"
            value={String(campaign.reachedContacts ?? 0)}
          />
          <InfoRow
            icon="briefcase-outline"
            label="Opportunities"
            value={String(campaign.reachedOpportunities ?? 0)}
          />
        </Section>

        <AuditSection entity={campaign as CampaignDto} />
      </ScrollView>
    </View>
  );
}
