import { NativeTabs } from "expo-router/native-tabs";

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
          size: 10,
        },
        selected: {
          color: "#DC2626",
          size: 10,
        },
      }}
    >
      <NativeTabs.Trigger name="calls">
        {/* <NativeTabs.Trigger.Icon md="phone" />r */}
        <NativeTabs.Trigger.Label>Calls</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="prospects">
        {/* <NativeTabs.Trigger.Icon md="people" /> */}
        <NativeTabs.Trigger.Label>Prospects</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="index">
        {/* <NativeTabs.Trigger.Icon md="home" /> */}
        <NativeTabs.Trigger.Label>Accueil</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="deals">
        {/* <NativeTabs.Trigger.Icon md="paid" /> */}
        <NativeTabs.Trigger.Label>Deals</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="tasks">
        {/* <NativeTabs.Trigger.Icon md="check" /> */}
        <NativeTabs.Trigger.Label>Tasks</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
