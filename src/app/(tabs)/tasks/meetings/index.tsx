import { Pfp } from "@/components/pfp";
import { MeetingDto, MeetingStatus, meetingsService } from "@/proxy/meetings";
import { router } from "expo-router";
import { EntityColumn, EntityListScreen } from "@/helpers/EntityListScreen";
import { enumLabel, formatDateTime, personName } from "@/helpers/format";

const displayName = (entity: MeetingDto) =>
  entity.name?.trim() || "Unnamed meeting";

const COLUMNS: EntityColumn<MeetingDto>[] = [
  {
    key: "pfp",
    label: "",
    width: 70,
    render: (entity) => <Pfp name={displayName(entity)} />,
  },
  { key: "name", label: "Name", width: 200 },
  {
    key: "status",
    label: "Status",
    width: 120,
    pill: true,
    render: (entity) => enumLabel(MeetingStatus, entity.status),
  },
  {
    key: "startTime",
    label: "Start time",
    width: 170,
    render: (entity) => formatDateTime(entity.startTime),
  },
  {
    key: "endTime",
    label: "End time",
    width: 170,
    render: (entity) => formatDateTime(entity.endTime),
  },
  { key: "location", label: "Location", width: 160 },
  {
    key: "contact",
    label: "Contact",
    width: 160,
    render: (entity) => (entity.contact ? personName(entity.contact) : "—"),
  },
  {
    key: "account",
    label: "Account",
    width: 160,
    render: (entity) => entity.account?.name ?? "—",
  },
];

export default function MeetingsScreen() {
  return (
    <EntityListScreen<MeetingDto>
      title="Meetings"
      subtitle="Your agenda, all in one place"
      placeholder="Search meetings..."
      itemLabel="meeting"
      columns={COLUMNS}
      fetchPage={(query) =>
        meetingsService.getList({
          SkipCount: query.SkipCount,
          MaxResultCount: query.MaxResultCount,
          filter: query.filter,
          Sorting: "",
        })
      }
      openDetails={(entity) =>
        router.push({
          pathname: "/(tabs)/tasks/meetings/[id]",
          params: { id: entity.id!.toString() },
        })
      }
      getKey={(entity, index) => entity.id ?? index}
      getDisplayName={displayName}
      getPhone={(entity) => entity.contact?.phone}
      errorMessage="Couldn't fetch meetings. please check your internet"
    />
  );
}
