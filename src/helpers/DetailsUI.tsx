import { Pfp } from "@/components/pfp";
import { Ionicons } from "@expo/vector-icons";
import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Pressable,
  Text,
  View,
} from "react-native";
import { formatDate } from "./format";

type IconName = keyof typeof Ionicons.glyphMap;

export const TONES = {
  red: { bg: "#FEE2E2", text: "#DC2626" },
  blue: { bg: "#DBEAFE", text: "#2563EB" },
  green: { bg: "#DCFCE7", text: "#16A34A" },
  amber: { bg: "#FEF3C7", text: "#D97706" },
  purple: { bg: "#F3E8FF", text: "#9333EA" },
  slate: { bg: "#F1F5F9", text: "#64748B" },
} as const;

export type Tone = keyof typeof TONES;

export function toneFor(
  tones: Partial<Record<number, Tone>>,
  value?: number | null,
): Tone {
  if (value === null || value === undefined) return "slate";
  return tones[value] ?? "slate";
}

export const openPhone = (phone?: string | null) => {
  if (!phone) return;
  Linking.openURL(`tel:${phone.trim().replaceAll(" ", "")}`);
};

export const openEmail = (email?: string | null) => {
  if (!email) return;
  Linking.openURL(`mailto:${email}`);
};

export const openWebsite = (website?: string | null) => {
  if (!website) return;
  Linking.openURL(website.startsWith("http") ? website : `https://${website}`);
};

export function useEntityDetails<T>(
  id: string | undefined,
  load: (id: string) => Promise<T>,
) {
  const [entity, setEntity] = useState<T>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadRef = useRef(load);
  loadRef.current = load;

  const fetchEntity = useCallback(async () => {
    if (!id) {
      setError("Missing record id.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setEntity(await loadRef.current(id));
    } catch {
      setError("Unable to load this record.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchEntity();
  }, [fetchEntity]);

  return { entity, loading, error, refetch: fetchEntity };
}

export function LoadingView({ label = "Loading..." }: { label?: string }) {
  return (
    <View className="flex-1 bg-white items-center justify-center">
      <ActivityIndicator size="large" color="#DC2626" />
      <Text className="text-gray-400 mt-3">{label}</Text>
    </View>
  );
}

export function ErrorView({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <View className="flex-1 bg-white items-center justify-center px-6">
      <Ionicons name="alert-circle-outline" size={44} color="#DC2626" />
      <Text className="text-base font-semibold text-gray-700 mt-3 text-center">
        {message}
      </Text>
      <Pressable
        onPress={onRetry}
        className="mt-5 rounded-lg bg-red-600 px-5 py-3"
      >
        <Text className="font-semibold text-white">Try again</Text>
      </Pressable>
    </View>
  );
}

export function InfoRow({
  icon,
  label,
  value,
  onPress,
  children,
}: {
  icon: IconName;
  label: string;
  value?: string | null;
  onPress?: () => void;
  children?: ReactNode;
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
        <Text className="text-xs text-gray-400 font-medium">{label}</Text>
        <Text className="text-sm text-slate-800 font-semibold mt-1">
          {value || children || "Not available"}
        </Text>
      </View>

      {onPress && <Ionicons name="open-outline" size={17} color="#9CA3AF" />}
    </Pressable>
  );
}

export function SectionTitle({
  title,
  icon,
}: {
  title: string;
  icon: IconName;
}) {
  return (
    <View className="flex-row items-center gap-2 mb-3">
      <Ionicons name={icon} size={18} color="#DC2626" />
      <Text className="text-base font-bold text-slate-800">{title}</Text>
    </View>
  );
}

export function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: IconName;
  children: ReactNode;
}) {
  return (
    <View className="mt-7">
      <SectionTitle title={title} icon={icon} />
      <View className="bg-white rounded-2xl px-4 border border-gray-100">
        {children}
      </View>
    </View>
  );
}

export function ProfileCard({
  name,
  status,
  tone = "slate",
  subtitle,
  description,
}: {
  name: string;
  status: string;
  tone?: Tone;
  subtitle?: string | null;
  description?: string | null;
}) {
  const colors = TONES[tone];

  return (
    <View className="bg-white rounded-2xl p-5 border border-gray-100">
      <View className="flex-row items-center">
        <Pfp name={name} />

        <View className="flex-1 ml-4">
          <Text className="text-xl font-extrabold text-slate-800">{name}</Text>

          <View
            className="self-start px-3 py-1 rounded-full mt-2"
            style={{ backgroundColor: colors.bg }}
          >
            <Text className="text-xs font-bold" style={{ color: colors.text }}>
              {status}
            </Text>
          </View>

          {subtitle ? (
            <Text className="text-xs text-gray-400 mt-1">{subtitle}</Text>
          ) : null}

          {description ? (
            <Text className="text-xs text-gray-400 mt-1">{description}</Text>
          ) : null}
        </View>
      </View>
    </View>
  );
}

export function QuickActionButton({
  icon,
  label,
  onPress,
  variant = "primary",
  disabled,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  variant?: "primary" | "outline";
  disabled?: boolean;
}) {
  const isPrimary = variant === "primary";

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      className={`flex-1 rounded-xl py-3 items-center flex-row justify-center gap-2 ${
        isPrimary ? "bg-red-600" : "bg-white border border-red-200"
      } ${disabled ? "opacity-40" : ""}`}
    >
      <Ionicons name={icon} size={18} color={isPrimary ? "white" : "#DC2626"} />
      <Text
        className={`font-bold text-sm ${
          isPrimary ? "text-white" : "text-red-600"
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function RelatedSection({
  items,
}: {
  items: { icon: IconName; label: string; value?: string | null }[];
}) {
  const visible = items.filter((item) => item.value);

  return (
    <Section title="Related" icon="link-outline">
      {visible.length === 0 ? (
        <InfoRow icon="remove-outline" label="Related records" value="None" />
      ) : (
        visible.map((item) => (
          <InfoRow
            key={item.label}
            icon={item.icon}
            label={item.label}
            value={item.value}
          />
        ))
      )}
    </Section>
  );
}

export function AuditSection({
  entity,
}: {
  entity: {
    creationTime?: string;
    creator?: { userName?: string | null } | null;
    lastModificationTime?: string | null;
    modifier?: { userName?: string | null } | null;
    owner?: { userName?: string | null } | null;
  };
}) {
  return (
    <Section title="Record Information" icon="shield-checkmark-outline">
      {entity.owner?.userName ? (
        <InfoRow
          icon="person-outline"
          label="Assigned To"
          value={entity.owner.userName}
        />
      ) : null}

      <InfoRow
        icon="time-outline"
        label="Created On"
        value={`${formatDate(entity.creationTime)} by ${
          entity.creator?.userName || "system"
        }`}
      />

      {entity.lastModificationTime ? (
        <InfoRow
          icon="create-outline"
          label="Last Modified"
          value={`${formatDate(entity.lastModificationTime)} by ${
            entity.modifier?.userName || "system"
          }`}
        />
      ) : null}
    </Section>
  );
}
