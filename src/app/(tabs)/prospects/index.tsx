import { Pfp } from "@/components/pfp";
import { LeadDto, LeadSource, LeadStatus, leadsService } from "@/proxy/leads";
import { router } from "expo-router";
import { EntityColumn, EntityListScreen } from "@/helpers/EntityListScreen";
import { enumLabel, personName } from "@/helpers/format";

const fullName = (lead: LeadDto) => personName(lead, "Unnamed lead");

const COLUMNS: EntityColumn<LeadDto>[] = [
  {
    key: "pfp",
    label: "",
    width: 70,
    render: (lead) => <Pfp name={fullName(lead)} />,
  },
  { key: "firstName", label: "First name", width: 140 },
  { key: "lastName", label: "Last name", width: 140 },
  { key: "phone", label: "Phone", width: 150 },
  { key: "email", label: "Email", width: 220 },
  {
    key: "status",
    label: "Status",
    width: 140,
    pill: true,
    render: (lead) => enumLabel(LeadStatus, lead.status),
  },
  {
    key: "source",
    label: "Source",
    width: 180,
    render: (lead) => enumLabel(LeadSource, lead.source),
  },
];

export default function LeadsScreen() {
  return (
    <EntityListScreen<LeadDto>
      title="Leads"
      subtitle="Manage and track your prospects"
      placeholder="Search leads..."
      itemLabel="lead"
      columns={COLUMNS}
      fetchPage={(query) =>
        leadsService.getList({
          SkipCount: query.SkipCount,
          MaxResultCount: query.MaxResultCount,
          filter: query.filter,
          Sorting: "",
        })
      }
      openDetails={(lead) =>
        router.push({
          pathname: "/(tabs)/prospects/[id]",
          params: { id: lead.id!.toString() },
        })
      }
      getKey={(lead, index) => lead.id ?? index}
      getDisplayName={fullName}
      getPhone={(lead) => lead.phone}
      errorMessage="Couldn't fetch leads. please check your internet"
    />
  );
}
