import { Pfp } from "@/components/pfp";
import {
  CallDirection,
  CallDto,
  CallStatus,
  callsService,
} from "@/proxy/calls";
import { router } from "expo-router";
import { EntityColumn, EntityListScreen } from "@/helpers/EntityListScreen";
import { enumLabel, formatDateTime, personName } from "@/helpers/format";

const displayName = (entity: CallDto) =>
  entity.name?.trim() || entity.phoneNumber || "Unnamed call";

const COLUMNS: EntityColumn<CallDto>[] = [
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
    render: (entity) => enumLabel(CallStatus, entity.status),
  },
  {
    key: "direction",
    label: "Direction",
    width: 120,
    render: (entity) => enumLabel(CallDirection, entity.direction),
  },
  { key: "phoneNumber", label: "Phone", width: 150 },
  {
    key: "startTime",
    label: "Start time",
    width: 170,
    render: (entity) => formatDateTime(entity.startTime),
  },
  {
    key: "duration",
    label: "Duration",
    width: 100,
    render: (entity) =>
      entity.duration === null || entity.duration === undefined
        ? "—"
        : String(entity.duration),
  },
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

export default function CallsScreen() {
  return (
    <EntityListScreen<CallDto>
      title="Calls"
      subtitle="Keep track of every conversation"
      placeholder="Search calls..."
      itemLabel="call"
      columns={COLUMNS}
      fetchPage={(query) =>
        callsService.getList({
          SkipCount: query.SkipCount,
          MaxResultCount: query.MaxResultCount,
          filter: query.filter,
          Sorting: "",
        })
      }
      openDetails={(entity) =>
        router.push({
          pathname: "/(tabs)/tasks/calls/[id]",
          params: { id: entity.id!.toString() },
        })
      }
      getKey={(entity, index) => entity.id ?? index}
      getDisplayName={displayName}
      getPhone={(entity) => entity.phoneNumber}
      errorMessage="Couldn't fetch calls. please check your internet"
    />
  );
}
