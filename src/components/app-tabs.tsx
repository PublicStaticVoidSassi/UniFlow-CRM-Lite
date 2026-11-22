import { NativeTabs } from "expo-router/unstable-native-tabs";

export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor="#FFFFFF"
      indicatorColor="#FEE2E2"
      rippleColor="#FECACA"
      iconColor={{
        default: "#9CA3AF",
        selected: "#DC2626",
      }}
      labelStyle={{
        default: {
          color: "#6B7280",
        },
        selected: {
          color: "#DC2626",
        },
      }}
    >
      <NativeTabs.Trigger name="calls">
        <NativeTabs.Trigger.Label>calls</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="phone" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="clients">
        <NativeTabs.Trigger.Label>Clients</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="people" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Accueil</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="deals">
        <NativeTabs.Trigger.Label>deals</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="paid" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="tasks">
        <NativeTabs.Trigger.Label>tasks</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="check" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
