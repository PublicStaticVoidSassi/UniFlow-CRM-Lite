import { Pfp } from "@/components/pfp";
import {
  AccountIndustry,
  AccountType,
  AccountDto as EntityDto,
  accountsService as restService,
} from "@/proxy/accounts";
import { router } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useGlobalModals } from "../Helpers/GlobalModal";
import { PhoneManager } from "../Helpers/PhoneManager";

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

const COLUMNS = [
  { key: "pfp", label: "", width: 70 },
  { key: "name", label: "name", width: 140 },
  { key: "description", label: "description", width: 140 },
  { key: "phone", label: "phone", width: 140 },
  { key: "fax", label: "fax", width: 140 },
  { key: "email", label: "email", width: 140 },
  { key: "website", label: "website", width: 140 },
  { key: "country", label: "country", width: 140 },
  { key: "type", label: "type", width: 100 },
  { key: "industry", label: "industry", width: 100 },
] as const;

type ColumnKey = (typeof COLUMNS)[number]["key"];

function openLeadDetails(lead: EntityDto) {
  router.push({
    pathname: "/(tabs)/accounts/[id]",
    params: { id: lead.id!.toString() },
  });
}

export default function AccountsScreen() {
  const [leads, setLeads] = useState<EntityDto[]>([]);
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const { showConfirmationDialogue } = useGlobalModals();

  const totalPages = Math.max(1, Math.ceil(totalCount / itemsPerPage));

  const fetchLeads = useCallback(async () => {
    setLoading(true);

    try {
      const result = await restService.getList({
        SkipCount: page * itemsPerPage,
        MaxResultCount: itemsPerPage,
        filter,
        Sorting: "",
      });
      console.log(result);
      setLeads(result.items ?? []);
      setTotalCount(result.totalCount ?? 0);
    } catch (error) {
      throw Error("Couldn't fetch accounts. please check your internet");
    } finally {
      setLoading(false);
    }
  }, [filter, page, itemsPerPage]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const handleSearch = (value: string) => {
    setFilter(value);
    setPage(0);
  };

  const getCellValue = (entity: EntityDto, key: ColumnKey) => {
    const value = entity[key];
    if (key === "type") {
      return AccountType[value as number];
    }
    if (key === "industry") {
      return AccountIndustry[value as number];
    }
    if (key === "pfp") {
      return <Pfp name={entity.name} />;
    }
    if (value === null || value === undefined || value === "") {
      return "—";
    }

    return String(value);
  };

  const openCallDialog = (entity: EntityDto) => {
    showConfirmationDialogue(
      "start call",
      `do you want to call ${entity.name}?`,
      () => {
        PhoneManager.callNumber(entity.phone);
      },
    );
  };

  const changePageSize = (size: number) => {
    setItemsPerPage(size);
    setPage(0);
  };

  return (
    <View className="flex-1 bg-gray-50 px-4 pt-5">
      <PageHeader
        fetch={fetchLeads}
        filter={filter}
        handleSearch={handleSearch}
        loading={loading}
        totalCount={totalCount}
      />

      <View className="min-h-0 flex-1 overflow-hidden rounded-xl border border-gray-200 bg-white">
        {loading ? (
          <LoadingView />
        ) : leads.length === 0 ? (
          <NoResultsView />
        ) : (
          <ResultsTable
            getCellValue={getCellValue}
            leads={leads}
            openCallDialog={openCallDialog}
          />
        )}
      </View>

      <Pagination
        changePageSize={changePageSize}
        itemsPerPage={itemsPerPage}
        loading={loading}
        page={page}
        setPage={setPage}
        totalCount={totalCount}
        totalPages={totalPages}
      />
    </View>
  );
}

const SearchBox = ({ filter, handleSearch }) => {
  return (
    <View className="mb-4 flex-row items-center rounded-xl border border-gray-200 bg-white px-3">
      <Text className="mr-2 text-lg text-gray-400">⌕</Text>
      <TextInput
        value={filter}
        onChangeText={handleSearch}
        placeholder="Search accounts..."
        placeholderTextColor="#9CA3AF"
        className="h-12 flex-1 text-base text-gray-900"
        returnKeyType="search"
        clearButtonMode="while-editing"
      />
    </View>
  );
};
const PageHeader = ({ filter, handleSearch, totalCount, fetch, loading }) => {
  return (
    <>
      <View className="mb-5">
        <Text className="text-2xl font-bold text-gray-900">Accounts</Text>
        <Text className="mt-1 text-sm text-gray-500">
          Manage companies and partners
        </Text>
      </View>

      <SearchBox filter={filter} handleSearch={handleSearch} />

      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-sm font-semibold text-gray-700">
          {totalCount} {totalCount === 1 ? "Account" : "Accounts"}
        </Text>

        <Pressable
          onPress={fetch}
          disabled={loading}
          className="disabled: rounded-lg border border-gray-200 bg-white px-3 py-2"
        >
          <Text className="text-sm font-semibold text-red-600">Refresh</Text>
        </Pressable>
      </View>
    </>
  );
};

const LoadingView = () => {
  return (
    <View className="flex-1 items-center justify-center">
      <ActivityIndicator size="large" color="#DC2626" />
      <Text className="mt-3 text-sm text-gray-500">Loading...</Text>
    </View>
  );
};
const NoResultsView = () => {
  return (
    <View className="flex-1 items-center justify-center px-6">
      <Text className="text-base font-semibold text-gray-700">
        No results found
      </Text>
      <Text className="mt-1 text-center text-sm text-gray-400">
        Try changing your search.
      </Text>
    </View>
  );
};

const ResultsTable = ({ leads, openCallDialog, getCellValue }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator
      nestedScrollEnabled
      className="flex-1"
    >
      <View className="flex-1">
        <View className="flex-row border-b border-gray-200 bg-gray-50">
          {COLUMNS.map((column) => (
            <View
              key={column.key}
              style={{ width: column.width }}
              className="justify-center px-4 py-4"
            >
              <Text className="text-xs font-bold uppercase tracking-wide text-gray-500">
                {column.label}
              </Text>
            </View>
          ))}
        </View>

        <ScrollView
          className="flex-1"
          nestedScrollEnabled
          showsVerticalScrollIndicator
        >
          {leads.map((lead, index) => (
            <Pressable
              key={lead.id ?? index}
              onPress={() => openLeadDetails(lead)}
              onLongPress={() => openCallDialog(lead)}
              className={`flex-row border-b border-gray-100 ${
                index % 2 === 0 ? "bg-white" : "bg-gray-50/60"
              } active:bg-red-50`}
            >
              {COLUMNS.map((column) => (
                <View
                  key={column.key}
                  style={{ width: column.width }}
                  className="justify-center px-4 py-4"
                >
                  {column.key === "type" ? (
                    <View className="self-start rounded-full bg-red-50 px-2.5 py-1">
                      <Text className="text-xs font-semibold text-red-700">
                        {getCellValue(lead, column.key)}
                      </Text>
                    </View>
                  ) : (
                    <Text numberOfLines={1} className="text-sm text-gray-700">
                      {getCellValue(lead, column.key)}
                    </Text>
                  )}
                </View>
              ))}
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
};

const Pagination = ({
  itemsPerPage,
  changePageSize,
  page,
  loading,
  setPage,
  totalPages,
  totalCount,
}) => {
  return (
    <View className="mt-3 shrink-0 rounded-xl border border-gray-200 bg-white px-3 py-3">
      <View className="flex flex-row flex-wrap items-center justify-between  w-full">
        <View className="flex flex-row justify-between items-center mb-5 w-full">
          <Text className="text-l text-gray-500 flex items-center">Rows:</Text>
          <View className="flex flex-row gap-2">
            {PAGE_SIZE_OPTIONS.map((size) => (
              <Pressable
                key={size}
                onPress={() => changePageSize(size)}
                className={`rounded-lg px-2.5 py-1.5 ${
                  itemsPerPage === size ? "bg-red-600" : "bg-gray-100"
                }`}
              >
                <Text
                  className={`text-xs font-semibold ${
                    itemsPerPage === size ? "text-white" : "text-gray-600"
                  }`}
                >
                  {size}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View className="flex flex-row justify-between items-center w-full">
          <Pressable
            disabled={page === 0 || loading}
            onPress={() => setPage((current) => Math.max(0, current - 1))}
            className={`rounded-lg px-3 py-2 ${
              page === 0 || loading ? "bg-gray-100" : "bg-red-50"
            }`}
          >
            <Text
              className={`text-sm font-semibold ${
                page === 0 || loading ? "text-gray-300" : "text-red-600"
              }`}
            >
              Previous
            </Text>
          </Pressable>

          <Text className="text-xs font-medium text-gray-600">
            {page + 1} / {totalPages}
          </Text>

          <Pressable
            disabled={page >= totalPages - 1 || loading}
            onPress={() =>
              setPage((current) => Math.min(totalPages - 1, current + 1))
            }
            className={`rounded-lg px-3 py-2 ${
              page >= totalPages - 1 || loading ? "bg-gray-100" : "bg-red-50"
            }`}
          >
            <Text
              className={`text-sm font-semibold ${
                page >= totalPages - 1 || loading
                  ? "text-gray-300"
                  : "text-red-600"
              }`}
            >
              Next
            </Text>
          </Pressable>
        </View>
      </View>

      <Text className="mt-2 text-center text-xs text-gray-400">
        Showing {totalCount === 0 ? 0 : page * itemsPerPage + 1}–
        {Math.min((page + 1) * itemsPerPage, totalCount)} of {totalCount}
      </Text>
    </View>
  );
};
