import {
  CampaignService,
  UniFlowCrmCampaignsCampaignDto as CampaignDto,
} from "@/_api";
import type { PagedResultDto } from "../abp";

interface CampaignQueryDto {
  name?: string;
  Sorting?: string;
  SkipCount?: number;
  MaxResultCount?: number;
}

enum CampaignStatus {
  Planned = 1,
  Active = 2,
  Inactive = 3,
  Completed = 4,
}

class campaignsService {
  public static async get(id: string): Promise<CampaignDto> {
    const data = await CampaignService.get({ id });
    if (typeof data == "undefined") {
      throw new Error("Proxy Error");
    }
    return data as unknown as CampaignDto;
  }
  public static async getList(
    query: CampaignQueryDto,
  ): Promise<PagedResultDto<CampaignDto>> {
    return (await CampaignService.getList(
      query,
    )) as unknown as PagedResultDto<CampaignDto>;
  }
}

export { CampaignDto, CampaignStatus, campaignsService };
