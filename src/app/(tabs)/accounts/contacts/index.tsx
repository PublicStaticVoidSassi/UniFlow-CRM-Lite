import { Pfp } from "@/components/pfp";
import {
  ContactDto,
  ContactSource,
  ContactStatus,
  contactsService,
} from "@/proxy/contacts";
import { router } from "expo-router";
import { EntityColumn, EntityListScreen } from "@/helpers/EntityListScreen";
import { enumLabel, personName } from "@/helpers/format";

const fullName = (entity: ContactDto) => personName(entity, "Unnamed contact");

const COLUMNS: EntityColumn<ContactDto>[] = [
  {
    key: "pfp",
    label: "",
    width: 70,
    render: (entity) => <Pfp name={fullName(entity)} />,
  },
  { key: "firstName", label: "First name", width: 140 },
  { key: "lastName", label: "Last name", width: 140 },
  { key: "phone", label: "Phone", width: 150 },
  { key: "email", label: "Email", width: 220 },
  { key: "job", label: "Job", width: 150 },
  {
    key: "status",
    label: "Status",
    width: 120,
    pill: true,
    render: (entity) => enumLabel(ContactStatus, entity.status),
  },
  {
    key: "source",
    label: "Source",
    width: 170,
    render: (entity) => enumLabel(ContactSource, entity.source),
  },
  {
    key: "account",
    label: "Account",
    width: 160,
    render: (entity) => entity.account?.name ?? "—",
  },
];

export default function ContactsScreen() {
  return (
    <EntityListScreen<ContactDto>
      title="Contacts"
      subtitle="Manage the people you do business with"
      placeholder="Search contacts..."
      itemLabel="contact"
      columns={COLUMNS}
      fetchPage={(query) =>
        contactsService.getList({
          SkipCount: query.SkipCount,
          MaxResultCount: query.MaxResultCount,
          filter: query.filter,
          Sorting: "",
        })
      }
      openDetails={(entity) =>
        router.push({
          pathname: "/(tabs)/accounts/contacts/[id]",
          params: { id: entity.id!.toString() },
        })
      }
      getKey={(entity, index) => entity.id ?? index}
      getDisplayName={fullName}
      getPhone={(entity) => entity.phone}
      errorMessage="Couldn't fetch contacts. please check your internet"
    />
  );
}
