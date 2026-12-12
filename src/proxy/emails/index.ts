import { EmailsService, UniFlowCrmEmailsEmailDto as EmailDto } from "@/_api";
import type { PagedResultDto } from "../abp";

interface EmailQueryDto {
  filter?: string;
  Sorting?: string;
  SkipCount?: number;
  MaxResultCount?: number;
}

enum EmailStatus {
  Draft = 0,
  Sending = 1,
  Sent = 2,
  Archived = 3,
  Failed = 4,
}

class emailsService {
  public static async get(id: string): Promise<EmailDto> {
    const data = await EmailsService.get({ id });
    if (typeof data == "undefined") {
      throw new Error("Proxy Error");
    }
    return data as unknown as EmailDto;
  }
  public static async getList(
    query: EmailQueryDto,
  ): Promise<PagedResultDto<EmailDto>> {
    return (await EmailsService.getList(
      query,
    )) as unknown as PagedResultDto<EmailDto>;
  }
}

export { EmailDto, EmailStatus, emailsService };
