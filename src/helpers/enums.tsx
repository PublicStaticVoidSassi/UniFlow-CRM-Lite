import { Text } from "react-native";
import { CallDirection, CallStatus } from "@/proxy/calls";
import { CampaignStatus } from "@/proxy/campaigns";
import { ContactSource, ContactStatus } from "@/proxy/contacts";
import { EmailStatus } from "@/proxy/emails";
import { LeadSource, LeadStatus } from "@/proxy/leads";
import { MeetingStatus } from "@/proxy/meetings";
import {
  OpportunityStage,
  OpportunityType,
  SaleStage,
} from "@/proxy/opportunities";
import { TaskPriority, TaskStatus } from "@/proxy/tasks";
import { enumLabel } from "./format";

type EnumValue = number | string | undefined | null;

const label = (values: { [key: number]: string }, e: EnumValue): string =>
  enumLabel(values, e === null || e === undefined ? e : Number(e));

export const ContactStatusText = ({ e }: { e: EnumValue }) => (
  <Text>{label(ContactStatus, e)}</Text>
);
export const ContactSourceText = ({ e }: { e: EnumValue }) => (
  <Text>{label(ContactSource, e)}</Text>
);

export const OpportunityStageText = ({ e }: { e: EnumValue }) => (
  <Text>{label(OpportunityStage, e)}</Text>
);
export const OpportunityTypeText = ({ e }: { e: EnumValue }) => (
  <Text>{label(OpportunityType, e)}</Text>
);
export const SaleStageText = ({ e }: { e: EnumValue }) => (
  <Text>{label(SaleStage, e)}</Text>
);

export const CampaignStatusText = ({ e }: { e: EnumValue }) => (
  <Text>{label(CampaignStatus, e)}</Text>
);

export const CallStatusText = ({ e }: { e: EnumValue }) => (
  <Text>{label(CallStatus, e)}</Text>
);
export const CallDirectionText = ({ e }: { e: EnumValue }) => (
  <Text>{label(CallDirection, e)}</Text>
);

export const TaskStatusText = ({ e }: { e: EnumValue }) => (
  <Text>{label(TaskStatus, e)}</Text>
);
export const TaskPriorityText = ({ e }: { e: EnumValue }) => (
  <Text>{label(TaskPriority, e)}</Text>
);

export const MeetingStatusText = ({ e }: { e: EnumValue }) => (
  <Text>{label(MeetingStatus, e)}</Text>
);

export const EmailStatusText = ({ e }: { e: EnumValue }) => (
  <Text>{label(EmailStatus, e)}</Text>
);

export const LeadStatusText = ({ e }: { e: EnumValue }) => (
  <Text>{label(LeadStatus, e)}</Text>
);
export const LeadSourceText = ({ e }: { e: EnumValue }) => (
  <Text>{label(LeadSource, e)}</Text>
);
