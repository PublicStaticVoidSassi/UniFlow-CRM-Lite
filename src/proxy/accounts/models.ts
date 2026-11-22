import type {
    EntityDto,
    FullAuditedEntityDto,
    IdentityUserDto,
    PagedAndSortedResultRequestDto,
} from "../abp";
import type { Currency } from "../moneys/currency.enum";
import type { AccountIndustry } from "./account-industry.enum";
import type { AccountType } from "./account-type.enum";

export interface AccountDto extends FullAuditedEntityDto<string> {
  name: string;
  description?: string | null;
  phone?: string | null;
  fax?: string | null;
  email?: string | null;
  website?: string | null;
  city?: string | null;
  street?: string | null;
  country?: string | null;
  postalCode?: number | null;
  type?: AccountType;
  industry?: AccountIndustry | null;
  revenueValue?: number | null;
  revenueCurrency?: Currency | null;
  employees?: number | null;
  userID?: string;
  owner?: IdentityUserDto | null;
  creator?: IdentityUserDto | null;
  modifier?: IdentityUserDto | null;
}

export interface AccountRequestDto extends PagedAndSortedResultRequestDto {
  name?: string | null;
  type?: AccountType | null;
  industry?: AccountIndustry | null;
}

export interface CreateUpdateAccountDto extends EntityDto<string> {
  name: string;
  description?: string | null;
  phoneCode?: string | null;
  phoneNumber?: string | null;
  faxCode?: string | null;
  faxNumber?: string | null;
  email?: string | null;
  website?: string | null;
  city?: string | null;
  street?: string | null;
  country?: string | null;
  postalCode?: number | null;
  type?: AccountType;
  industry?: AccountIndustry | null;
  revenueAmount?: number | null;
  revenueCurrency?: Currency | null;
  employees?: number | null;
  campaignId?: string | null;
  userID?: string | null;
}

export interface AccountPerIndustryDto {
  industry?: AccountIndustry;
  count?: number;
}

export interface AccountPerTypeDto {
  type?: AccountType;
  count?: number;
}
