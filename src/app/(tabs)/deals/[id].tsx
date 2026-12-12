import {
  OpportunityDto,
  OpportunityStage,
  OpportunityType,
  opportunitiesService,
  SaleStage,
} from "@/proxy/opportunities";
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
import {
  enumLabel,
  formatDate,
  formatMoney,
  personName,
} from "@/helpers/format";
import { OpportunityTypeText, SaleStageText } from "@/helpers/enums";

const STAGE_TONES = {
  0: "slate",
  1: "blue",
  2: "blue",
  3: "amber",
  4: "amber",
  5: "amber",
  6: "purple",
  7: "purple",
  8: "green",
  9: "red",
} as const;

export default function OpportunityDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    entity: opportunity,
    loading,
    error,
    refetch,
  } = useEntityDetails(id, (id) => opportunitiesService.get(id));

  if (loading) return <LoadingView label="Loading opportunity..." />;
  if (!opportunity || error) {
    return (
      <ErrorView
        message={error ?? "Opportunity not found."}
        onRetry={refetch}
      />
    );
  }

  const name = opportunity.name?.trim() || "Unnamed opportunity";

  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        <ProfileCard
          name={name}
          status={enumLabel(OpportunityStage, opportunity.stage)}
          tone={toneFor(STAGE_TONES, opportunity.stage)}
          subtitle={enumLabel(OpportunityType, opportunity.type)}
          description={opportunity.description}
        />

        {(opportunity.contact?.phone || opportunity.contact?.email) && (
          <View className="flex-row gap-3 mt-4">
            {opportunity.contact?.phone && (
              <QuickActionButton
                icon="call-outline"
                label="Call contact"
                onPress={() => openPhone(opportunity.contact?.phone)}
              />
            )}
            {opportunity.contact?.email && (
              <QuickActionButton
                icon="mail-outline"
                label="Email contact"
                variant="outline"
                onPress={() => openEmail(opportunity.contact?.email)}
              />
            )}
          </View>
        )}

        <Section title="Opportunity Information" icon="briefcase-outline">
          <InfoRow
            icon="cash-outline"
            label="Amount"
            value={formatMoney(
              opportunity.amountValue,
              opportunity.amountCurrency,
            )}
          />
          <InfoRow
            icon="stats-chart-outline"
            label="Stage"
            value={enumLabel(OpportunityStage, opportunity.stage)}
          />
          <InfoRow icon="pricetag-outline" label="Type">
            <OpportunityTypeText
              e={opportunity.type ?? OpportunityType.NewBusiness}
            />
          </InfoRow>
          <InfoRow icon="trending-up-outline" label="Sale Stage">
            <SaleStageText e={opportunity.saleStage ?? SaleStage.Prospecting} />
          </InfoRow>
          <InfoRow
            icon="pie-chart-outline"
            label="Probability"
            value={
              opportunity.probability === null ||
              opportunity.probability === undefined
                ? undefined
                : `${opportunity.probability}%`
            }
          />
          <InfoRow
            icon="arrow-forward-outline"
            label="Next Step"
            value={opportunity.nextStep}
          />
          <InfoRow
            icon="checkmark-done-outline"
            label="Closed At"
            value={formatDate(opportunity.closedAt)}
          />
        </Section>

        <RelatedSection
          items={[
            {
              icon: "business-outline",
              label: "Account",
              value: opportunity.account?.name,
            },
            {
              icon: "person-outline",
              label: "Contact",
              value: opportunity.contact
                ? personName(opportunity.contact)
                : undefined,
            },
            {
              icon: "funnel-outline",
              label: "Lead",
              value: opportunity.lead
                ? personName(opportunity.lead)
                : undefined,
            },
            {
              icon: "megaphone-outline",
              label: "Campaign ID",
              value: opportunity.campaignId,
            },
          ]}
        />

        <AuditSection entity={opportunity as OpportunityDto} />
      </ScrollView>
    </View>
  );
}
