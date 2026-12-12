import { Pfp } from "@/components/pfp";
import { EmailDto, EmailStatus, emailsService } from "@/proxy/emails";
import { router } from "expo-router";
import { EntityColumn, EntityListScreen } from "@/helpers/EntityListScreen";
import { enumLabel, formatDateTime, personName } from "@/helpers/format";

const displayName = (entity: EmailDto) =>
  entity.subject?.trim() || "Untitled email";

const COLUMNS: EntityColumn<EmailDto>[] = [
  {
    key: "pfp",
    label: "",
    width: 70,
    render: (entity) => <Pfp name={displayName(entity)} />,
  },
  { key: "subject", label: "Subject", width: 240 },
  {
    key: "status",
    label: "Status",
    width: 110,
    pill: true,
    render: (entity) => enumLabel(EmailStatus, entity.status),
  },
  { key: "from", label: "From", width: 180 },
  { key: "to", label: "To", width: 180 },
  {
    key: "sentAt",
    label: "Sent at",
    width: 170,
    render: (entity) => formatDateTime(entity.sentAt),
  },
  {
    key: "isHtml",
    label: "Format",
    width: 90,
    render: (entity) =>
      entity.isHtml === null || entity.isHtml === undefined
        ? "—"
        : entity.isHtml
          ? "HTML"
          : "Text",
  },
  {
    key: "contact",
    label: "Contact",
    width: 160,
    render: (entity) => (entity.contact ? personName(entity.contact) : "—"),
  },
];

export default function EmailsScreen() {
  return (
    <EntityListScreen<EmailDto>
      title="Emails"
      subtitle="Every message you sent or received"
      placeholder="Search emails..."
      itemLabel="email"
      columns={COLUMNS}
      fetchPage={(query) =>
        emailsService.getList({
          SkipCount: query.SkipCount,
          MaxResultCount: query.MaxResultCount,
          filter: query.filter,
          Sorting: "",
        })
      }
      openDetails={(entity) =>
        router.push({
          pathname: "/(tabs)/tasks/emails/[id]",
          params: { id: entity.id!.toString() },
        })
      }
      getKey={(entity, index) => entity.id ?? index}
      getDisplayName={displayName}
      getPhone={(entity) => entity.contact?.phone}
      errorMessage="Couldn't fetch emails. please check your internet"
    />
  );
}
