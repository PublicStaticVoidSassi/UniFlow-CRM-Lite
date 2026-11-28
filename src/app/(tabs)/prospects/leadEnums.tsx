import { LeadStatus, LeadSource } from "@/proxy/leads"
import { Text } from 'react-native';
export const LeadStatusText = ({ e }: { e: LeadStatus | string | number }) => {
  const status = (LeadStatus[e as number]).toString();
  return <Text>{status}</Text>
}
export const LeadSourceText = ({ e }: { e: LeadSource | string | number }) => {
  const status = (LeadSource[e as number]).toString();
  return <Text>{status}</Text>
}
