import { CallsService, UniFlowCrmCallsCallDto as CallDto } from "@/_api";
import type { PagedResultDto } from "../abp";

interface CallQueryDto {
  filter?: string;
  Sorting?: string;
  SkipCount?: number;
  MaxResultCount?: number;
}

enum CallStatus {
  Planned = 0,
  Held = 1,
  NotHeld = 2,
  Cancelled = 3,
}

enum CallDirection {
  Outbound = 0,
  Inbound = 1,
}

class callsService {
  public static async get(id: string): Promise<CallDto> {
    const data = await CallsService.get({ id });
    if (typeof data == "undefined") {
      throw new Error("Proxy Error");
    }
    return data as unknown as CallDto;
  }
  public static async getList(
    query: CallQueryDto,
  ): Promise<PagedResultDto<CallDto>> {
    return (await CallsService.getList(
      query,
    )) as unknown as PagedResultDto<CallDto>;
  }
}

export { CallDirection, CallDto, CallStatus, callsService };
