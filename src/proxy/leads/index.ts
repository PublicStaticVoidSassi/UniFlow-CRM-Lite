import {
  LeadsService,
  UniFlowCrmLeadsCreateUpdateLeadDto as CreateUpdateLeadDto,
  UniFlowCrmLeadsLeadDto as LeadDto,
} from "@/_api";
import { PagedResultDto } from '../abp';

interface LeadQueryDto {
  filter?: string;
  Sorting?: string;
  SkipCount?: number;
  MaxResultCount?: number;

}

class leadsService {
  public static async delete(id: string): Promise<void> {
    await LeadsService.delete({ id });
  }
  public static async get(id: string): Promise<LeadDto> {

    const data = (await LeadsService.get({ id }));
    if (typeof (data) == 'undefined') {
      throw new Error("Proxy Error");
    }
    return data;
  }
  public static async update(props: { id: string, uniFlowCrmLeadsCreateUpdateLeadDto?: CreateUpdateLeadDto }): Promise<LeadDto> {

    const data = (await LeadsService.update(props)).data;
    if (typeof (data) == 'undefined') {
      throw new Error("Proxy Error");
    }
    return data;
  }
  public static async getList(query: LeadQueryDto) {
    return (await LeadsService.getList(query));
    // const data = (await LeadsService.getList(query)).data;
    // if (typeof (data) == 'undefined') {
    //   throw new Error("Proxy Error");
    // }
    // return { ...data } as PagedResultDto<LeadDto>;
  }
  public static async create(uniFlowCrmLeadsCreateUpdateLeadDto: CreateUpdateLeadDto) {

    const data = (await LeadsService.create({ uniFlowCrmLeadsCreateUpdateLeadDto })).data;
    if (typeof (data) == 'undefined') {
      throw new Error("Proxy Error");
    }
    return data;
  }
  public static convert(id: string) {

    return LeadsService.convert({ id });
  }
  public static qualify(id: string) {
    return LeadsService.qualify({ id });
  }
}

enum LeadStatus {
  New = 0,
  Qualified = 1,
  InProcess = 2,
  Converted = 3,
  Recycled = 4,
  Dead = 5,
}

enum LeadSource {
  Unset = 0,
  ExistingCustomer = 1,
  SelfGenerated = 2,
  Employee = 3,
  Partner = 4,
  PublicRelations = 5,
  DirectMail = 6,
  Conference = 7,
  TradeShow = 8,
  WebSite = 9,
  WordOfMouth = 10,
  Email = 11,
  Campaign = 12,
  ColdCall = 13,
  Other = 14,
}

export {
  leadsService,
  CreateUpdateLeadDto,
  LeadDto,
  LeadSource,
  LeadStatus,
}
