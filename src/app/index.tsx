import { StatusBar } from "expo-status-bar";
import {
  ArrowUpRight,
  CalendarPlus,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Euro,
  Handshake,
  Phone,
  Plus,
  TrendingUp,
  UserRoundSearch,
  Users,
} from "lucide-react-native";
import { Pressable, ScrollView, Text, View } from "react-native";

const stats = [
  {
    title: "Prospects",
    value: "128",
    icon: UserRoundSearch,
    color: "#DC2626",
    bg: "bg-red-50",
  },
  {
    title: "Clients",
    value: "64",
    icon: Users,
    color: "#16A34A",
    bg: "bg-green-50",
  },
  {
    title: "Opportunités",
    value: "23",
    icon: Handshake,
    color: "#D97706",
    bg: "bg-amber-50",
  },
  {
    title: "Tâches",
    value: "12",
    icon: ClipboardCheck,
    color: "#7C3AED",
    bg: "bg-purple-50",
  },
];

const actions = [
  { title: "Nouveau prospect", icon: Plus },
  { title: "Opportunité", icon: Handshake },
  { title: "Rendez-vous", icon: CalendarPlus },
  { title: "Nouvel appel", icon: Phone },
];

const tasks = [
  {
    title: "Contacter Ahmed Benali",
    subtitle: "Prospect · 09:30",
    status: "Urgent",
    color: "text-red-600",
    bg: "bg-red-50",
  },
  {
    title: "Préparer une proposition",
    subtitle: "Entreprise ABC · 11:00",
    status: "En cours",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "Relancer un client",
    subtitle: "Société XYZ · 14:30",
    status: "À faire",
    color: "text-slate-600",
    bg: "bg-slate-100",
  },
];

const leads = [
  {
    initials: "MB",
    name: "Mohamed Bensaid",
    company: "Entreprise Alpha",
    status: "Nouveau",
    color: "text-red-600",
  },
  {
    initials: "SK",
    name: "Sarah Khelifi",
    company: "Groupe Horizon",
    status: "Qualifié",
    color: "text-green-600",
  },
  {
    initials: "YA",
    name: "Yacine Amrani",
    company: "Tech Solutions",
    status: "En attente",
    color: "text-amber-600",
  },
];

function ProfilePicture() {
  return (
    <Pressable className="relative w-12 h-12 rounded-full bg-red-100 items-center justify-center">
      <Text className="font-bold text-red-700">AS</Text>
      <View className="absolute right-0 top-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
    </Pressable>
  );
}
function StatisticsWidget() {
  return (
    <>
      <SectionTitle title="Vue d'ensemble" />

      <View className="flex-row flex-wrap gap-3 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <View
              key={stat.title}
              className="bg-white rounded-2xl p-4 flex-1 min-w-[45%] border border-slate-100"
              style={{
                elevation: 1,
                shadowColor: "#000",
                shadowOpacity: 0.03,
                shadowRadius: 5,
              }}
            >
              <View
                className={`w-11 h-11 rounded-xl items-center justify-center ${stat.bg}`}
              >
                <Icon size={21} color={stat.color} />
              </View>

              <Text className="text-2xl font-bold text-[#1E293B] mt-4">
                {stat.value}
              </Text>

              <Text className="text-sm text-slate-500 mt-1">{stat.title}</Text>
            </View>
          );
        })}
      </View>
    </>
  );
}
function QuickActionWidget() {
  return (
    <>
      <SectionTitle title="Actions rapides" />
      <View className="flex-row flex-wrap gap-3 mb-8">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Pressable
              key={action.title}
              className="bg-white border border-slate-200 rounded-xl p-4 flex-1 min-w-[45%] flex-row items-center active:bg-red-50"
              onPress={() => {}}
            >
              <View className="bg-red-50 rounded-lg p-2">
                <Icon size={18} color="#DC2626" />
              </View>

              <Text className="text-slate-700 text-xs font-semibold ml-2 flex-1">
                {action.title}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </>
  );
}
function TasksWidget() {
  return (
    <>
      {" "}
      <SectionTitle title="Mes tâches" />
      <View className="bg-white rounded-2xl border border-slate-100 mb-8 px-4">
        {tasks.map((task, index) => (
          <View
            key={task.title}
            className={`py-4 flex-row items-center ${
              index !== 0 ? "border-t border-slate-100" : ""
            }`}
          >
            <View className="flex-1 pr-2">
              <Text className="font-semibold text-slate-800">{task.title}</Text>

              <View className="flex-row items-center mt-2">
                <Clock size={12} color="#94A3B8" />

                <Text className="text-xs text-slate-400 ml-1">
                  {task.subtitle}
                </Text>
              </View>
            </View>

            <View className={`px-2.5 py-1.5 rounded-lg ${task.bg}`}>
              <Text className={`text-xs font-semibold ${task.color}`}>
                {task.status}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </>
  );
}
function RecentLeadsWidget() {
  return (
    <>
      {" "}
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-lg font-bold text-[#1E293B]">
          Derniers prospects
        </Text>

        <Pressable className="flex-row items-center">
          <Text className="text-red-600 text-sm font-semibold">Voir tout</Text>
          <ChevronRight size={16} color="#DC2626" />
        </Pressable>
      </View>
      <View className="bg-white rounded-2xl border border-slate-100 px-4">
        {leads.map((lead, index) => (
          <Pressable
            key={lead.name}
            className={`flex-row items-center py-4 ${
              index !== 0 ? "border-t border-slate-100" : ""
            }`}
            onPress={() => {}}
          >
            <View className="w-11 h-11 rounded-full bg-red-50 items-center justify-center">
              <Text className="font-bold text-red-700">{lead.initials}</Text>
            </View>

            <View className="flex-1 ml-3">
              <Text className="font-semibold text-slate-800">{lead.name}</Text>

              <Text className="text-xs text-slate-400 mt-1">
                {lead.company}
              </Text>
            </View>

            <Text className={`text-xs font-semibold ${lead.color}`}>
              {lead.status}
            </Text>
          </Pressable>
        ))}
      </View>
    </>
  );
}
function HeaderWidget() {
  return (
    <>
      <View className="flex-row items-center justify-between mt-4 mb-8">
        <View>
          <Text className="text-xs font-semibold tracking-widest text-slate-400">
            ESPACE COMMERCIAL
          </Text>

          <Text className="text-3xl font-bold text-[#1E293B] mt-2">
            Bonjour 👋
          </Text>

          <Text className="text-sm text-slate-500 mt-1">
            Voici votre activité commerciale.
          </Text>
        </View>

        <ProfilePicture />
      </View>
    </>
  );
}
export default function HomeScreen() {
  return (
    <View className="flex-1 bg-[#F8F9FB]">
      <StatusBar style="dark" />

      <ScrollView
        className="flex-1"
        contentContainerClassName="p-5 pb-12"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <HeaderWidget />

        {/* Revenue */}
        <TotalRevenue />

        {/* Statistics */}
        <StatisticsWidget />

        {/* Quick Actions */}
        <QuickActionWidget />

        {/* Tasks */}
        <TasksWidget />

        {/* Recent Leads */}
        <RecentLeadsWidget />

        <View className="h-8" />
      </ScrollView>
    </View>
  );
}

function SectionTitle({ title }: { title: string }) {
  return <Text className="text-lg font-bold text-[#1E293B] mb-4">{title}</Text>;
}
function TotalRevenue() {
  function DZDRevenue() {
    return (
      <View className="bg-[#DC2626] rounded-2xl p-5 mb-8">
        <View className="flex-row justify-between items-start">
          <View>
            <Text className="text-red-100 text-sm">
              Chiffre d'affaires potentiel
            </Text>

            <Text className="text-white text-3xl font-bold mt-3">
              245 000 DA
            </Text>
          </View>

          <View className="bg-white/15 rounded-xl p-3">
            <TrendingUp size={23} color="white" />
          </View>
        </View>

        <View className="flex-row items-center mt-4">
          <ArrowUpRight size={17} color="#BBF7D0" />

          <Text className="text-green-100 text-sm ml-1 font-medium">
            +12,5 % par rapport au mois dernier
          </Text>
        </View>
      </View>
    );
  }
  function EURRevenue() {
    return (
      <View className="bg-[#0044aa] rounded-2xl p-5 mb-8">
        <View className="flex-row justify-between items-start">
          <View>
            <Text className="text-red-100 text-sm">
              Chiffre d'affaires potentiel
            </Text>

            <Text className="text-white text-3xl font-bold mt-3">
              2450 <Euro color={"#ffffff"} />
            </Text>
          </View>

          <View className="bg-white/15 rounded-xl p-3">
            <TrendingUp size={23} color="white" />
          </View>
        </View>

        <View className="flex-row items-center mt-4">
          <ArrowUpRight size={17} color="#BBF7D0" />

          <Text className="text-green-100 text-sm ml-1 font-medium">
            +12,5 % par rapport au mois dernier
          </Text>
        </View>
      </View>
    );
  }
  function USDRevenue() {
    return (
      <View className="bg-[#00aa01] rounded-2xl p-5 mb-8">
        <View className="flex-row justify-between items-start">
          <View>
            <Text className="text-red-100 text-sm">
              Chiffre d'affaires potentiel
            </Text>

            <Text className="text-white text-3xl font-bold mt-3">2300 $</Text>
          </View>

          <View className="bg-white/15 rounded-xl p-3">
            <TrendingUp size={23} color="white" />
          </View>
        </View>

        <View className="flex-row items-center mt-4">
          <ArrowUpRight size={17} color="#BBF7D0" />

          <Text className="text-green-100 text-sm ml-1 font-medium">
            +12,5 % par rapport au mois dernier
          </Text>
        </View>
      </View>
    );
  }
  return (
    <>
      <SectionTitle title="Performance commerciale" />
      <ScrollView horizontal={true}>
        <DZDRevenue />
        <View className="me-4" />
        <EURRevenue />
        <View className="me-4" />

        <USDRevenue />
      </ScrollView>
    </>
  );
}
