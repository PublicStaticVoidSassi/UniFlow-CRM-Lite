import {
  AccountDto,
  AccountIndustry,
  AccountType,
  accountsService,
} from "@/proxy/accounts";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import {
  AuditSection,
  ErrorView,
  InfoRow,
  LoadingView,
  openEmail,
  openPhone,
  openWebsite,
  ProfileCard,
  QuickActionButton,
  Section,
  toneFor,
  useEntityDetails,
} from "@/helpers/DetailsUI";
import { enumLabel, formatMoney } from "@/helpers/format";

const TYPE_TONES = {
  1: "slate",
  2: "red",
  3: "green",
  4: "blue",
  5: "purple",
  6: "blue",
  7: "amber",
  8: "amber",
  9: "purple",
  10: "slate",
} as const;

export default function AccountDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    entity: account,
    loading,
    error,
    refetch,
  } = useEntityDetails(id, (id) => accountsService.get(id));

  if (loading) return <LoadingView label="Loading account..." />;
  if (!account || error) {
    return (
      <ErrorView message={error ?? "Account not found."} onRetry={refetch} />
    );
  }

  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        <ProfileCard
          name={account.name}
          status={enumLabel(AccountType, account.type)}
          tone={toneFor(TYPE_TONES, account.type)}
          subtitle={enumLabel(AccountIndustry, account.industry)}
          description={account.description}
        />

        {(account.phone || account.email || account.website) && (
          <View className="flex-row gap-3 mt-4">
            {account.phone && (
              <QuickActionButton
                icon="call-outline"
                label="Call"
                onPress={() => openPhone(account.phone)}
              />
            )}
            {account.email && (
              <QuickActionButton
                icon="mail-outline"
                label="Email"
                variant="outline"
                onPress={() => openEmail(account.email)}
              />
            )}
            {account.website && (
              <QuickActionButton
                icon="globe-outline"
                label="Website"
                variant="outline"
                onPress={() => openWebsite(account.website)}
              />
            )}
          </View>
        )}

        <Section title="Contact Information" icon="person-outline">
          <InfoRow
            icon="call-outline"
            label="Phone Number"
            value={account.phone}
            onPress={account.phone ? () => openPhone(account.phone) : undefined}
          />
          <InfoRow
            icon="mail-outline"
            label="Email Address"
            value={account.email}
            onPress={account.email ? () => openEmail(account.email) : undefined}
          />
          <InfoRow
            icon="globe-outline"
            label="Website"
            value={account.website}
            onPress={
              account.website ? () => openWebsite(account.website) : undefined
            }
          />
          <InfoRow icon="print-outline" label="Fax" value={account.fax} />
        </Section>

        <Section title="Address" icon="location-outline">
          <InfoRow icon="home-outline" label="Street" value={account.street} />
          <InfoRow icon="business-outline" label="City" value={account.city} />
          <InfoRow
            icon="flag-outline"
            label="Country"
            value={account.country}
          />
          <InfoRow
            icon="map-outline"
            label="Postal Code"
            value={
              account.postalCode === null || account.postalCode === undefined
                ? undefined
                : String(account.postalCode)
            }
          />
        </Section>

        <Section title="Company Information" icon="business-outline">
          <InfoRow icon="pricetag-outline" label="Type">
            {enumLabel(AccountType, account.type)}
          </InfoRow>
          <InfoRow icon="grid-outline" label="Industry">
            {enumLabel(AccountIndustry, account.industry)}
          </InfoRow>
          <InfoRow
            icon="people-outline"
            label="Employees"
            value={
              account.employees === null || account.employees === undefined
                ? undefined
                : String(account.employees)
            }
          />
          <InfoRow
            icon="cash-outline"
            label="Revenue"
            value={formatMoney(account.revenueValue, account.revenueCurrency)}
          />
        </Section>

        <AuditSection entity={account as AccountDto} />
      </ScrollView>
    </View>
  );
}
