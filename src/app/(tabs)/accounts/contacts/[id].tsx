import {
  ContactDto,
  ContactSource,
  ContactStatus,
  contactsService,
} from "@/proxy/contacts";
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
  RelatedSection,
  Section,
  toneFor,
  useEntityDetails,
} from "@/helpers/DetailsUI";
import { enumLabel, personName } from "@/helpers/format";
import { ContactSourceText } from "@/helpers/enums";

const STATUS_TONES = { 0: "slate", 1: "green" } as const;

export default function ContactDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    entity: contact,
    loading,
    error,
    refetch,
  } = useEntityDetails(id, (id) => contactsService.get(id));

  if (loading) return <LoadingView label="Loading contact..." />;
  if (!contact || error) {
    return (
      <ErrorView message={error ?? "Contact not found."} onRetry={refetch} />
    );
  }

  const fullName = personName(contact, "Unnamed contact");

  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        <ProfileCard
          name={fullName}
          status={enumLabel(ContactStatus, contact.status)}
          tone={toneFor(STATUS_TONES, contact.status)}
          subtitle={
            [contact.job, contact.departement].filter(Boolean).join(" · ") ||
            undefined
          }
          description={contact.description}
        />

        {(contact.phone || contact.email || contact.website) && (
          <View className="flex-row gap-3 mt-4">
            {contact.phone && (
              <QuickActionButton
                icon="call-outline"
                label="Call"
                onPress={() => openPhone(contact.phone)}
              />
            )}
            {contact.email && (
              <QuickActionButton
                icon="mail-outline"
                label="Email"
                variant="outline"
                onPress={() => openEmail(contact.email)}
              />
            )}
            {contact.website && (
              <QuickActionButton
                icon="globe-outline"
                label="Website"
                variant="outline"
                onPress={() => openWebsite(contact.website)}
              />
            )}
          </View>
        )}

        <Section title="Contact Information" icon="person-outline">
          <InfoRow
            icon="call-outline"
            label="Phone Number"
            value={contact.phone}
            onPress={contact.phone ? () => openPhone(contact.phone) : undefined}
          />
          <InfoRow
            icon="mail-outline"
            label="Email Address"
            value={contact.email}
            onPress={contact.email ? () => openEmail(contact.email) : undefined}
          />
          <InfoRow
            icon="globe-outline"
            label="Website"
            value={contact.website}
            onPress={
              contact.website ? () => openWebsite(contact.website) : undefined
            }
          />
          <InfoRow icon="print-outline" label="Fax" value={contact.fax} />
        </Section>

        <Section title="Address" icon="location-outline">
          <InfoRow icon="home-outline" label="Street" value={contact.street} />
          <InfoRow icon="business-outline" label="City" value={contact.city} />
          <InfoRow
            icon="flag-outline"
            label="Country"
            value={contact.country}
          />
          <InfoRow
            icon="map-outline"
            label="Postal Code"
            value={
              contact.postalCode === null || contact.postalCode === undefined
                ? undefined
                : String(contact.postalCode)
            }
          />
        </Section>

        <Section title="Professional Information" icon="briefcase-outline">
          <InfoRow icon="briefcase-outline" label="Job" value={contact.job} />
          <InfoRow
            icon="people-outline"
            label="Department"
            value={contact.departement}
          />
          <InfoRow icon="flag-outline" label="Source">
            <ContactSourceText e={contact.source ?? ContactSource.Unset} />
          </InfoRow>
        </Section>

        <RelatedSection
          items={[
            {
              icon: "business-outline",
              label: "Account",
              value: contact.account?.name,
            },
            {
              icon: "funnel-outline",
              label: "Lead",
              value: contact.lead ? personName(contact.lead) : undefined,
            },
            {
              icon: "megaphone-outline",
              label: "Campaign ID",
              value: contact.campaignId,
            },
          ]}
        />

        <AuditSection entity={contact as ContactDto} />
      </ScrollView>
    </View>
  );
}
