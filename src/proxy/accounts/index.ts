import { AccountsService } from "@/_api";
import type {
  EntityDto,
  FullAuditedEntityDto,
  IdentityUserDto,
  PagedAndSortedResultRequestDto,
  PagedResultDto,
} from "../abp";
import type { Currency } from "../moneys/currency.enum";

export enum AccountIndustry {
  Apparel = 0,
  Banking = 1,
  Biotechnology = 2,
  Chemicals = 3,
  Communications = 4,
  Construction = 5,
  Consulting = 6,
  Education = 7,
  Electronics = 8,
  Energy = 9,
  Engineering = 10,
  Entertainment = 11,
  Environmental = 12,
  Finance = 13,
  Government = 14,
  Healthcare = 15,
  Hospitality = 16,
  Insurance = 17,
  Machinery = 18,
  Manufacturing = 19,
  Media = 20,
  NotForProfit = 21,
  Recreation = 22,
  Retail = 23,
  Shipping = 24,
  Technology = 25,
  Telecommunications = 26,
  Transportation = 27,
  Utilities = 28,
  Other = 29,
}

export enum AccountType {
  Analyst = 1,
  Competitor = 2,
  Customer = 3,
  Integrator = 4,
  Investor = 5,
  Partner = 6,
  Press = 7,
  Prospect = 8,
  Reseller = 9,
  Other = 10,
}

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

interface AccountQueryDto {
  filter?: string;
  Sorting?: string;
  SkipCount?: number;
  MaxResultCount?: number;
}

export class accountsService {
  public static async delete(id: string): Promise<void> {
    await AccountsService.delete({ id });
  }
  public static async get(id: string): Promise<AccountDto> {
    const data = await AccountsService.get({ id });
    if (typeof data == "undefined") {
      throw new Error("Proxy Error");
    }
    return data as unknown as AccountDto;
  }
  public static async update(props: {
    id: string;
    uniFlowCrmLeadsCreateUpdateLeadDto?: CreateUpdateAccountDto;
  }): Promise<AccountDto> {
    const data = (await AccountsService.update(props)).data;
    if (typeof data == "undefined") {
      throw new Error("Proxy Error");
    }
    return data as AccountDto;
  }
  public static async getList(
    query: AccountQueryDto,
  ): Promise<PagedResultDto<AccountDto>> {
    return (await AccountsService.getList(
      query,
    )) as unknown as PagedResultDto<AccountDto>;
  }
  public static async create(
    uniFlowCrmAccountsCreateUpdateAccountDto: CreateUpdateAccountDto,
  ) {
    // const data = (
    //   await AccountsService.create({ uniFlowCrmAccountsCreateUpdateAccountDto })
    // ).data;
    // if (typeof data == "undefined") {
    //   throw new Error("Proxy Error");
    // }
    // return data;
  }
}
