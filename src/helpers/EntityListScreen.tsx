import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { isUnauthorized } from "@/auth/session";
import { useGlobalModals } from "./GlobalModal";
import { PhoneManager } from "./PhoneManager";

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

const pluralize = (label: string) =>
  label.endsWith("y") ? `${label.slice(0, -1)}ies` : `${label}s`;

export type EntityColumn<T> = {
  key: string;
  label: string;
  width: number;
  pill?: boolean;
  render?: (entity: T) => ReactNode;
};

export type EntityPageQuery = {
  SkipCount: number;
  MaxResultCount: number;
  filter: string;
};

export type EntityPage<T> = {
  items?: T[];
  totalCount?: number;
};

type EntityListScreenProps<T> = {
  title: string;
  subtitle: string;
  placeholder: string;
  itemLabel: string;
  columns: EntityColumn<T>[];
  fetchPage: (query: EntityPageQuery) => Promise<EntityPage<T>>;
  openDetails: (entity: T) => void;
  getKey?: (entity: T, index: number) => string | number;
  getDisplayName?: (entity: T) => string;
  getPhone?: (entity: T) => string | null | undefined;
  errorMessage: string;
};

export function EntityListScreen<T>({
  title,
  subtitle,
  placeholder,
  itemLabel,
  columns,
  fetchPage,
  openDetails,
  getKey,
  getDisplayName,
  getPhone,
  errorMessage,
}: EntityListScreenProps<T>) {
  const [entities, setEntities] = useState<T[]>([]);
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const { showConfirmationDialogue } = useGlobalModals();

  const fetchPageRef = useRef(fetchPage);
  fetchPageRef.current = fetchPage;
  const errorMessageRef = useRef(errorMessage);
  errorMessageRef.current = errorMessage;

  const totalPages = Math.max(1, Math.ceil(totalCount / itemsPerPage));

  const fetchEntities = useCallback(async () => {
    setLoading(true);

    try {
      const result = await fetchPageRef.current({
        SkipCount: page * itemsPerPage,
        MaxResultCount: itemsPerPage,
        filter,
      });
      setEntities(result.items ?? []);
      setTotalCount(result.totalCount ?? 0);
    } catch (error) {
      if (isUnauthorized(error)) return;
      throw Error(errorMessageRef.current);
    } finally {
      setLoading(false);
    }
  }, [filter, page, itemsPerPage]);

  useEffect(() => {
    fetchEntities();
  }, [fetchEntities]);

  const handleSearch = (value: string) => {
    setFilter(value);
    setPage(0);
  };

  const getCellValue = (entity: T, column: EntityColumn<T>): ReactNode => {
    if (column.render) return column.render(entity);

    const value = (entity as Record<string, unknown>)[column.key];
    if (value === null || value === undefined || value === "") {
      return "—";
    }

    return String(value);
  };

  const openCallDialog = (entity: T) => {
    const phone = getPhone?.(entity);
    if (!phone) return;

    showConfirmationDialogue(
      "start call",
      `do you want to call ${getDisplayName?.(entity) ?? phone}?`,
      () => {
        PhoneManager.callNumber(phone);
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
        fetch={fetchEntities}
        filter={filter}
        handleSearch={handleSearch}
        loading={loading}
        totalCount={totalCount}
        title={title}
        subtitle={subtitle}
        placeholder={placeholder}
        itemLabel={itemLabel}
      />

      <View className="min-h-0 flex-1 overflow-hidden rounded-xl border border-gray-200 bg-white">
        {loading ? (
          <LoadingView />
        ) : entities.length === 0 ? (
          <NoResultsView />
        ) : (
          <ResultsTable
            columns={columns}
            entities={entities}
            getCellValue={getCellValue}
            getKey={getKey}
            openCallDialog={getPhone ? openCallDialog : undefined}
            openDetails={openDetails}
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

const SearchBox = ({
  filter,
  handleSearch,
  placeholder,
}: {
  filter: string;
  handleSearch: (value: string) => void;
  placeholder: string;
}) => {
  return (
    <View className="mb-4 flex-row items-center rounded-xl border border-gray-200 bg-white px-3">
      <Text className="mr-2 text-lg text-gray-400">⌕</Text>
      <TextInput
        value={filter}
        onChangeText={handleSearch}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        className="h-12 flex-1 text-base text-gray-900"
        returnKeyType="search"
        clearButtonMode="while-editing"
      />
    </View>
  );
};

const PageHeader = ({
  filter,
  handleSearch,
  totalCount,
  fetch,
  loading,
  title,
  subtitle,
  placeholder,
  itemLabel,
}: {
  filter: string;
  handleSearch: (value: string) => void;
  totalCount: number;
  fetch: () => void;
  loading: boolean;
  title: string;
  subtitle: string;
  placeholder: string;
  itemLabel: string;
}) => {
  return (
    <>
      <View className="mb-5">
        <Text className="text-2xl font-bold text-gray-900">{title}</Text>
        <Text className="mt-1 text-sm text-gray-500">{subtitle}</Text>
      </View>

      <SearchBox
        filter={filter}
        handleSearch={handleSearch}
        placeholder={placeholder}
      />

      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-sm font-semibold text-gray-700">
          {totalCount} {totalCount === 1 ? itemLabel : pluralize(itemLabel)}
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

const ResultsTable = <T,>({
  entities,
  columns,
  getCellValue,
  getKey,
  openDetails,
  openCallDialog,
}: {
  entities: T[];
  columns: EntityColumn<T>[];
  getCellValue: (entity: T, column: EntityColumn<T>) => ReactNode;
  getKey?: (entity: T, index: number) => string | number;
  openDetails: (entity: T) => void;
  openCallDialog?: (entity: T) => void;
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator
      nestedScrollEnabled
      className="flex-1"
    >
      <View className="flex-1">
        <View className="flex-row border-b border-gray-200 bg-gray-50">
          {columns.map((column) => (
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
          {entities.map((entity, index) => (
            <Pressable
              key={getKey?.(entity, index) ?? index}
              onPress={() => openDetails(entity)}
              onLongPress={
                openCallDialog ? () => openCallDialog(entity) : undefined
              }
              className={`flex-row border-b border-gray-100 ${
                index % 2 === 0 ? "bg-white" : "bg-gray-50/60"
              } active:bg-red-50`}
            >
              {columns.map((column) => (
                <View
                  key={column.key}
                  style={{ width: column.width }}
                  className="justify-center px-4 py-4"
                >
                  {column.pill ? (
                    <View className="self-start rounded-full bg-red-50 px-2.5 py-1">
                      <Text className="text-xs font-semibold text-red-700">
                        {getCellValue(entity, column)}
                      </Text>
                    </View>
                  ) : (
                    <Text numberOfLines={1} className="text-sm text-gray-700">
                      {getCellValue(entity, column)}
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
}: {
  itemsPerPage: number;
  changePageSize: (size: number) => void;
  page: number;
  loading: boolean;
  setPage: (updater: (current: number) => number) => void;
  totalPages: number;
  totalCount: number;
}) => {
  return (
    <View className="mt-3 shrink-0 rounded-xl border border-gray-200 bg-white px-3 py-3">
      <View className="flex flex-row flex-wrap items-center justify-between w-full">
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
