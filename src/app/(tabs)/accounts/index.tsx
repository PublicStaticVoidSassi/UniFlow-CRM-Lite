import { Pfp } from "@/components/pfp";
import {
  AccountDto,
  AccountIndustry,
  AccountType,
  accountsService,
} from "@/proxy/accounts";
import { router } from "expo-router";
import { EntityColumn, EntityListScreen } from "@/helpers/EntityListScreen";
import { enumLabel } from "@/helpers/format";

const COLUMNS: EntityColumn<AccountDto>[] = [
  {
    key: "pfp",
    label: "",
    width: 70,
    render: (entity) => <Pfp name={entity.name} />,
  },
  { key: "name", label: "Name", width: 160 },
  { key: "description", label: "Description", width: 160 },
  { key: "phone", label: "Phone", width: 140 },
  { key: "fax", label: "Fax", width: 140 },
  { key: "email", label: "Email", width: 200 },
  { key: "website", label: "Website", width: 160 },
  { key: "country", label: "Country", width: 130 },
  {
    key: "type",
    label: "Type",
    width: 120,
    pill: true,
    render: (entity) => enumLabel(AccountType, entity.type),
  },
  {
    key: "industry",
    label: "Industry",
    width: 140,
    render: (entity) => enumLabel(AccountIndustry, entity.industry),
  },
];

export default function AccountsScreen() {
  return (
    <EntityListScreen<AccountDto>
      title="Accounts"
      subtitle="Manage companies and partners"
      placeholder="Search accounts..."
      itemLabel="account"
      columns={COLUMNS}
      fetchPage={(query) =>
        accountsService.getList({
          SkipCount: query.SkipCount,
          MaxResultCount: query.MaxResultCount,
          filter: query.filter,
          Sorting: "",
        })
      }
      openDetails={(entity) =>
        router.push({
          pathname: "/(tabs)/accounts/[id]",
          params: { id: entity.id.toString() },
        })
      }
      getKey={(entity, index) => entity.id ?? index}
      getDisplayName={(entity) => entity.name}
      getPhone={(entity) => entity.phone}
      errorMessage="Couldn't fetch accounts. please check your internet"
    />
  );
}
