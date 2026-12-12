import {
  MeetingsService,
  UniFlowCrmMeetingsMeetingDto as MeetingDto,
} from "@/_api";
import type { PagedResultDto } from "../abp";

interface MeetingQueryDto {
  filter?: string;
  Sorting?: string;
  SkipCount?: number;
  MaxResultCount?: number;
}

enum MeetingStatus {
  Planned = 0,
  Held = 1,
  NotHeld = 2,
  Cancelled = 3,
}

class meetingsService {
  public static async get(id: string): Promise<MeetingDto> {
    const data = await MeetingsService.get({ id });
    if (typeof data == "undefined") {
      throw new Error("Proxy Error");
    }
    return data as unknown as MeetingDto;
  }
  public static async getList(
    query: MeetingQueryDto,
  ): Promise<PagedResultDto<MeetingDto>> {
    return (await MeetingsService.getList(
      query,
    )) as unknown as PagedResultDto<MeetingDto>;
  }
}

export { MeetingDto, meetingsService, MeetingStatus };
