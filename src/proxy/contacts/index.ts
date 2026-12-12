import {
  ContactsService,
  UniFlowCrmContactsContactDto as ContactDto,
} from "@/_api";
import type { PagedResultDto } from "../abp";

interface ContactQueryDto {
  filter?: string;
  Sorting?: string;
  SkipCount?: number;
  MaxResultCount?: number;
}

enum ContactStatus {
  Inactive = 0,
  Active = 1,
}

enum ContactSource {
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
  ConvertedFromLead = 15,
}

class contactsService {
  public static async get(id: string): Promise<ContactDto> {
    const data = await ContactsService.get({ id });
    if (typeof data == "undefined") {
      throw new Error("Proxy Error");
    }
    return data as unknown as ContactDto;
  }
  public static async getList(
    query: ContactQueryDto,
  ): Promise<PagedResultDto<ContactDto>> {
    return (await ContactsService.getList(
      query,
    )) as unknown as PagedResultDto<ContactDto>;
  }
}

export { ContactDto, ContactSource, contactsService, ContactStatus };
