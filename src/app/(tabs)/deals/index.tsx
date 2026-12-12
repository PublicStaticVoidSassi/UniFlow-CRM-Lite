import { Pfp } from "@/components/pfp";
import {
  OpportunityDto,
  OpportunityStage,
  OpportunityType,
  opportunitiesService,
  SaleStage,
} from "@/proxy/opportunities";
import { router } from "expo-router";
import { EntityColumn, EntityListScreen } from "@/helpers/EntityListScreen";
import {
  enumLabel,
  formatDate,
  formatMoney,
  personName,
} from "@/helpers/format";

const displayName = (entity: OpportunityDto) =>
  entity.name?.trim() || "Unnamed opportunity";

const COLUMNS: EntityColumn<OpportunityDto>[] = [
  {
    key: "pfp",
    label: "",
    width: 70,
    render: (entity) => <Pfp name={displayName(entity)} />,
  },
  { key: "name", label: "Name", width: 200 },
  {
    key: "amount",
    label: "Amount",
    width: 150,
    render: (entity) => formatMoney(entity.amountValue, entity.amountCurrency),
  },
  {
    key: "stage",
    label: "Stage",
    width: 180,
    pill: true,
    render: (entity) => enumLabel(OpportunityStage, entity.stage),
  },
  {
    key: "type",
    label: "Type",
    width: 150,
    render: (entity) => enumLabel(OpportunityType, entity.type),
  },
  {
    key: "saleStage",
    label: "Sale stage",
    width: 150,
    render: (entity) => enumLabel(SaleStage, entity.saleStage),
  },
  {
    key: "probability",
    label: "Probability",
    width: 110,
    render: (entity) =>
      entity.probability === null || entity.probability === undefined
        ? "—"
        : `${entity.probability}%`,
  },
  {
    key: "account",
    label: "Account",
    width: 160,
    render: (entity) => entity.account?.name ?? "—",
  },
  {
    key: "contact",
    label: "Contact",
    width: 160,
    render: (entity) => (entity.contact ? personName(entity.contact) : "—"),
  },
  {
    key: "closedAt",
    label: "Closed at",
    width: 140,
    render: (entity) => formatDate(entity.closedAt),
  },
];

export default function OpportunitiesScreen() {
  return (
    <EntityListScreen<OpportunityDto>
      title="Opportunities"
      subtitle="Track your deals through the pipeline"
      placeholder="Search opportunities..."
      itemLabel="opportunity"
      columns={COLUMNS}
      fetchPage={(query) =>
        opportunitiesService.getList({
          SkipCount: query.SkipCount,
          MaxResultCount: query.MaxResultCount,
          filter: query.filter,
          Sorting: "",
        })
      }
      openDetails={(entity) =>
        router.push({
          pathname: "/(tabs)/deals/[id]",
          params: { id: entity.id!.toString() },
        })
      }
      getKey={(entity, index) => entity.id ?? index}
      getDisplayName={displayName}
      getPhone={(entity) => entity.contact?.phone}
      errorMessage="Couldn't fetch opportunities. please check your internet"
    />
  );
}
