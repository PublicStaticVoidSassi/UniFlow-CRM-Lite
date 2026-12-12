import { Pfp } from "@/components/pfp";
import {
  CampaignDto,
  CampaignStatus,
  campaignsService,
} from "@/proxy/campaigns";
import { router } from "expo-router";
import { EntityColumn, EntityListScreen } from "@/helpers/EntityListScreen";
import { enumLabel, formatDate, formatMoney } from "@/helpers/format";

const displayName = (entity: CampaignDto) =>
  entity.name?.trim() || "Unnamed campaign";

const COLUMNS: EntityColumn<CampaignDto>[] = [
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
    width: 130,
    pill: true,
    render: (entity) => enumLabel(CampaignStatus, entity.status),
  },
  {
    key: "budget",
    label: "Budget",
    width: 150,
    render: (entity) => formatMoney(entity.budgetValue, entity.budgetCurrency),
  },
  {
    key: "costSoFar",
    label: "Cost so far",
    width: 150,
    render: (entity) =>
      formatMoney(entity.costSoFarValue, entity.costSoFarCurrency),
  },
  {
    key: "startDate",
    label: "Start date",
    width: 140,
    render: (entity) => formatDate(entity.startDate),
  },
  {
    key: "endDate",
    label: "End date",
    width: 140,
    render: (entity) => formatDate(entity.endDate),
  },
  { key: "assignedTo", label: "Assigned to", width: 160 },
];

export default function CampaignsScreen() {
  return (
    <EntityListScreen<CampaignDto>
      title="Campaigns"
      subtitle="Plan and track your marketing campaigns"
      placeholder="Search campaigns..."
      itemLabel="campaign"
      columns={COLUMNS}
      fetchPage={(query) =>
        campaignsService.getList({
          SkipCount: query.SkipCount,
          MaxResultCount: query.MaxResultCount,
          name: query.filter,
          Sorting: "",
        })
      }
      openDetails={(entity) =>
        router.push({
          pathname: "/(tabs)/deals/campaigns/[id]",
          params: { id: entity.id!.toString() },
        })
      }
      getKey={(entity, index) => entity.id ?? index}
      getDisplayName={displayName}
      errorMessage="Couldn't fetch campaigns. please check your internet"
    />
  );
}
