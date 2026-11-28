

import { useLocalSearchParams, router } from "expo-router";
import { useEffect, useCallback, ReactNode, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  LeadDto,
  leadsService,
  LeadStatus,
} from "@/proxy/leads";
import { LeadSourceText, LeadStatusText } from "./leadEnums";
import { Pfp } from "@/components/pfp";

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  New: { bg: "#DBEAFE", text: "#2563EB" },
  Qualified: { bg: "#DCFCE7", text: "#16A34A" },
  Unqualified: { bg: "#F1F5F9", text: "#64748B" },
  Converted: { bg: "#F3E8FF", text: "#9333EA" },
};

function formatDate(value?: string | null) {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function InfoRow({
  icon,
  label,
  value,
  onPress,
  children
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string | null;
  onPress?: () => void;
  children?: ReactNode
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      className="flex-row items-center py-4 border-b border-gray-100"
    >
      <View className="w-10 h-10 rounded-xl bg-red-50 items-center justify-center">
        <Ionicons name={icon} size={19} color="#DC2626" />
      </View>

      <View className="flex-1 ml-3">
        <Text className="text-xs text-gray-400 font-medium">
          {label}
        </Text>
        <Text className="text-sm text-slate-800 font-semibold mt-1">
          {value || children}
        </Text>
      </View>

      {onPress && (
        <Ionicons name="open-outline" size={17} color="#9CA3AF" />
      )}
    </Pressable>
  );
}

function SectionTitle({
  title,
  icon,
}: {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
}) {
  return (
    <View className="flex-row items-center gap-2 mb-3">
      <Ionicons name={icon} size={18} color="#DC2626" />
      <Text className="text-base font-bold text-slate-800">
        {title}
      </Text>
    </View>
  );
}



export default function LeadDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [lead, setLead] = useState<LeadDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  async function convertLead(lead: LeadDto) {
    try {
      await leadsService.convert(lead.id!);
    } catch {
      Alert.alert("something went wrong")
    }
    finally {
      fetchLead();
    }
  }
  async function qualifyLead(lead: LeadDto) {
    try {
      await leadsService.qualify(lead.id!);
    } catch {
      Alert.alert("something went wrong")
    } finally {
      fetchLead();
    }
  }
  // Fetch the lead using your generated API service.
  // Replace this method if your generated service uses another signature.
  const fetchLead = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await leadsService.get(id);
      setLead(result);
    } catch (err) {
      setError("Unable to load this lead.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchLead();
  }, [fetchLead]);

  if (loading) {
    return (
      <View className="flex-1 bg-white items-center justify-center">
        <ActivityIndicator size="large" color="#DC2626" />
        <Text className="text-gray-400 mt-3">Loading lead...</Text>
      </View>
    );
  }

  if (error || !lead) {
    return (
      <View className="flex-1 bg-white items-center justify-center px-6">
        <Ionicons name="alert-circle-outline" size={48} color="#DC2626" />
        <Text className="text-lg font-bold text-slate-800 mt-3">
          Lead not found
        </Text>
        <Text className="text-sm text-gray-400 mt-1 text-center">
          {error || "This lead could not be found."}
        </Text>
        <Pressable
          onPress={() => router.back()}
          className="mt-5 bg-red-600 px-6 py-3 rounded-xl"
        >
          <Text className="text-white font-bold">Go back</Text>
        </Pressable>
      </View>
    );
  }

  const fullName =
    `${lead.firstName || ""} ${lead.lastName || ""}`.trim() ||
    "Unnamed Lead";

  const status = String(lead.status ?? "New");
  const statusColor = STATUS_COLORS[status] ?? {
    bg: "#F1F5F9",
    text: "#64748B",
  };

  return (
    <View className="flex-1 bg-[#F8FAFC]">


      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        {/* Lead profile */}
        <View className="bg-white rounded-2xl p-5 border border-gray-100">
          <View className="flex-row items-center">
            <Pfp name={fullName} />

            <View className="flex-1 ml-4">
              <Text className="text-xl flex justify-content-between font-extrabold text-slate-800">
                <Text className="">{fullName}   </Text>
                <View
                  className="self-start px-3 py-1 rounded-full mt-2"
                  style={{ backgroundColor: statusColor.bg }}
                >
                  <Text
                    className="text-xs font-bold"
                    style={{ color: statusColor.text }}
                  >
                    <LeadStatusText e={status} />
                  </Text>
                </View>
              </Text>

              <Text className="text-xs text-gray-400 mt-1">
                {lead.description}
              </Text>


            </View>
          </View>
        </View>

        {/* Quick actions */}
        <View className="flex-row gap-3 mt-4">
          {lead.phone && <Pressable
            disabled={!lead.phone}
            onPress={() => Linking.openURL(`tel:${lead.phone}`)}
            className="flex-1 bg-red-600 rounded-xl py-3 items-center flex-row justify-center gap-2"
          >
            <Ionicons name="call-outline" size={18} color="white" />
            <Text className="text-white font-bold text-sm">Call</Text>
          </Pressable>}

          {lead.email && <Pressable
            disabled={!lead.email}
            onPress={() => Linking.openURL(`mailto:${lead.email}`)}
            className="flex-1 bg-white border border-red-200 rounded-xl py-3 items-center flex-row justify-center gap-2"
          >
            <Ionicons name="mail-outline" size={18} color="#DC2626" />
            <Text className="text-red-600 font-bold text-sm">Email</Text>
          </Pressable>}
          {(lead.status != LeadStatus.Qualified || (lead.status) != LeadStatus.Converted) &&
            <Pressable
              onPress={() => qualifyLead(lead)}

              className="flex-1 bg-white border border-cyan-600 rounded-xl py-3 items-center flex-row justify-center gap-2"
            >
              <Ionicons name="mail-outline" size={18} color="#0088ff" />
              <Text className="text-cyan-600 font-bold text-sm">Qualify</Text>
            </Pressable>
          }
          {(lead.status == LeadStatus.Qualified && (lead.status) != LeadStatus.Converted) &&
            <Pressable
              disabled={!lead.email}
              onPress={() => convertLead(lead)}
              className="flex-1 bg-white border border-red-200 rounded-xl py-3 items-center flex-row justify-center gap-2"
            >
              <Ionicons name="mail-outline" size={18} color="#DC2626" />
              <Text className="text-red-600 font-bold text-sm">Email</Text>
            </Pressable>
          }
        </View>

        {/* Contact information */}
        <View className="mt-7">
          <SectionTitle title="Contact Information" icon="person-outline" />

          <View className="bg-white rounded-2xl px-4 border border-gray-100">
            <InfoRow
              icon="call-outline"
              label="Phone Number"
              value={lead.phone}
              onPress={
                lead.phone
                  ? () => Linking.openURL(`tel:${lead.phone}`)
                  : undefined
              }
            />

            <InfoRow
              icon="mail-outline"
              label="Email Address"
              value={lead.email}
              onPress={
                lead.email
                  ? () => Linking.openURL(`mailto:${lead.email}`)
                  : undefined
              }
            />
          </View>
        </View>

        {/* Lead information */}
        <View className="mt-7">
          <SectionTitle title="Lead Information" icon="briefcase-outline" />

          <View className="bg-white rounded-2xl px-4 border border-gray-100">
            <InfoRow
              icon="link"
              label="Assigned To"
              value={lead.owner?.userName}
            />
            <InfoRow
              icon="flag-outline"
              label="Lead Source"
            >
              <LeadSourceText e={lead.source} />
            </InfoRow>

            <InfoRow
              icon="time-outline"
              label="Created On"
              value={formatDate(lead.creationTime) + " by " + (lead.creator?.userName || "system")}
            />
            {lead.lastModificationTime &&
              <InfoRow
                icon="create-outline"
                label="Last Modified"
                value={formatDate(lead.lastModificationTime) + " by " + lead.modifier?.userName}
              />
            }
          </View>
        </View>


      </ScrollView>
    </View>
  );
}

