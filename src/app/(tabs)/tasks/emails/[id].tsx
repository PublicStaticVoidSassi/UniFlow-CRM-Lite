import { EmailDto, EmailStatus, emailsService } from "@/proxy/emails";
import { useLocalSearchParams } from "expo-router";
import { Linking, ScrollView, Text, View } from "react-native";
import {
  AuditSection,
  ErrorView,
  InfoRow,
  LoadingView,
  ProfileCard,
  QuickActionButton,
  RelatedSection,
  Section,
  toneFor,
  useEntityDetails,
} from "@/helpers/DetailsUI";
import { enumLabel, formatDateTime, personName } from "@/helpers/format";
import { EmailStatusText } from "@/helpers/enums";

const STATUS_TONES = {
  0: "slate",
  1: "blue",
  2: "green",
  3: "purple",
  4: "red",
} as const;

export default function EmailDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    entity: email,
    loading,
    error,
    refetch,
  } = useEntityDetails(id, (id) => emailsService.get(id));

  if (loading) return <LoadingView label="Loading email..." />;
  if (!email || error) {
    return (
      <ErrorView message={error ?? "Email not found."} onRetry={refetch} />
    );
  }

  const subject = email.subject?.trim() || "Untitled email";

  const reply = () => {
    if (!email.from) return;
    Linking.openURL(
      `mailto:${email.from}?subject=${encodeURIComponent(`Re: ${subject}`)}`,
    );
  };

  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        <ProfileCard
          name={subject}
          status={enumLabel(EmailStatus, email.status)}
          tone={toneFor(STATUS_TONES, email.status)}
          subtitle={email.from}
        />

        {email.from && (
          <View className="flex-row gap-3 mt-4">
            <QuickActionButton
              icon="arrow-undo-outline"
              label="Reply"
              onPress={reply}
            />
          </View>
        )}

        <Section title="Email Information" icon="mail-outline">
          <InfoRow icon="person-outline" label="From" value={email.from} />
          <InfoRow icon="send-outline" label="To" value={email.to} />
          <InfoRow icon="copy-outline" label="Cc" value={email.cc} />
          <InfoRow icon="eye-off-outline" label="Bcc" value={email.bcc} />
          <InfoRow
            icon="time-outline"
            label="Sent At"
            value={formatDateTime(email.sentAt)}
          />
          <InfoRow icon="flag-outline" label="Status">
            <EmailStatusText e={email.status ?? EmailStatus.Draft} />
          </InfoRow>
          <InfoRow
            icon="code-outline"
            label="Format"
            value={email.isHtml ? "HTML" : "Plain text"}
          />
        </Section>

        <Section title="Body" icon="document-text-outline">
          <Text selectable className="py-4 text-sm leading-5 text-gray-700">
            {email.body?.trim() || "This email has no body."}
          </Text>
        </Section>

        <RelatedSection
          items={[
            {
              icon: "business-outline",
              label: "Account",
              value: email.account?.name,
            },
            {
              icon: "person-outline",
              label: "Contact",
              value: email.contact ? personName(email.contact) : undefined,
            },
            {
              icon: "briefcase-outline",
              label: "Opportunity",
              value: email.opportunity?.name,
            },
            {
              icon: "funnel-outline",
              label: "Lead",
              value: email.lead ? personName(email.lead) : undefined,
            },
          ]}
        />

        <AuditSection entity={email as EmailDto} />
      </ScrollView>
    </View>
  );
}
