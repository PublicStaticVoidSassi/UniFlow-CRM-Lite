import {
  OpportunitiesService,
  UniFlowCrmOpportunitiesOpportunityDto as OpportunityDto,
} from "@/_api";
import type { PagedResultDto } from "../abp";

interface OpportunityQueryDto {
  filter?: string;
  Sorting?: string;
  SkipCount?: number;
  MaxResultCount?: number;
}

enum OpportunityStage {
  Prospecting = 0,
  Qualification = 1,
  NeedsAnalysis = 2,
  ValueProposition = 3,
  IdDecisionMakers = 4,
  PerceptionAnalysis = 5,
  ProposalPriceQuote = 6,
  NegotiationReview = 7,
  ClosedWon = 8,
  ClosedLost = 9,
}

enum OpportunityType {
  NewBusiness = 0,
  ExistingBusiness = 1,
  Renewal = 2,
}

enum SaleStage {
  Prospecting = 0,
  Qualification = 1,
  Proposal = 2,
  Negotiation = 3,
  Closed = 4,
}

class opportunitiesService {
  public static async get(id: string): Promise<OpportunityDto> {
    const data = await OpportunitiesService.get({ id });
    if (typeof data == "undefined") {
      throw new Error("Proxy Error");
    }
    return data as unknown as OpportunityDto;
  }
  public static async getList(
    query: OpportunityQueryDto,
  ): Promise<PagedResultDto<OpportunityDto>> {
    return (await OpportunitiesService.getList(
      query,
    )) as unknown as PagedResultDto<OpportunityDto>;
  }
}

export {
  OpportunityDto,
  OpportunityStage,
  OpportunityType,
  opportunitiesService,
  SaleStage,
};
