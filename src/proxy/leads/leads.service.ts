import { PagedResultDto } from "../abp";
import { api } from "../api";
import { LeadSource } from "./lead-source.enum";
import { LeadStatus } from "./lead-status.enum";
import { CreateUpdateLeadDto, LeadDto, LeadRequestDto } from "./models";

class LeadsService {
  private readonly endpoint = "/app/leads"; //TODO

  async convert(id: string): Promise<string> {
    const response = await api.post<string>(`${this.endpoint}/${id}/convert`);
    return response.data;
  }

  async create(input: CreateUpdateLeadDto): Promise<LeadDto> {
    const response = await api.post<LeadDto>(this.endpoint, input);
    return response.data;
  }

  async delete(id: string): Promise<void> {
    await api.delete(`${this.endpoint}/${id}`);
  }

  async get(id: string): Promise<LeadDto> {
    const response = await api.get<LeadDto>(`${this.endpoint}/${id}`);
    return response.data;
  }

  async getList(input: LeadRequestDto): Promise<PagedResultDto<LeadDto>> {
    const response = await api.get<PagedResultDto<LeadDto>>(this.endpoint, {
      params: {
        filter: input.filter,
        sorting: input.sorting,
        skipCount: input.skipCount,
        maxResultCount: input.maxResultCount,
      },
    });

    return response.data;
  }

  async qualify(id: string): Promise<void> {
    await api.post(`${this.endpoint}/${id}/qualify`);
  }

  async update(id: string, input: CreateUpdateLeadDto): Promise<LeadDto> {
    const response = await api.put<LeadDto>(`${this.endpoint}/${id}`, input);

    return response.data;
  }
}
class FakeLeadsService {
  leads: LeadDto[] = [
    {
      id: "lead-001",
      firstName: "John",
      lastName: "Smith",
      description: "Interested in enterprise CRM solutions.",
      status: LeadStatus.New,
      source: LeadSource.WebSite,
      phone: "+213555123456",
      email: "john.smith@example.com",
      userID: "user-001",
      owner: null,
      creator: null,
      modifier: null,
      account: null,
      accountID: null,
      campaignId: null,
    },
    {
      id: "lead-002",
      firstName: "Sarah",
      lastName: "Johnson",
      description: "Referred by an existing customer.",
      status: LeadStatus.Qualified,
      source: LeadSource.WordOfMouth,
      phone: "+213555234567",
      email: "sarah.j@example.com",
      userID: "user-002",
      owner: null,
      creator: null,
      modifier: null,
      account: null,
      accountID: null,
      campaignId: null,
    },
    {
      id: "lead-003",
      firstName: "Michael",
      lastName: "Brown",
      description: "Met during the annual technology conference.",
      status: LeadStatus.InProcess,
      source: LeadSource.Conference,
      phone: "+213555345678",
      email: "michael.b@example.com",
      userID: "user-001",
      owner: null,
      creator: null,
      modifier: null,
      account: null,
      accountID: null,
      campaignId: null,
    },
    {
      id: "lead-004",
      firstName: "Emily",
      lastName: "Davis",
      description: "Successfully converted into a customer.",
      status: LeadStatus.Converted,
      source: LeadSource.ExistingCustomer,
      phone: "+213555456789",
      email: "emily.d@example.com",
      userID: "user-003",
      owner: null,
      creator: null,
      modifier: null,
      account: null,
      accountID: null,
      campaignId: null,
    },
    {
      id: "lead-005",
      firstName: "David",
      lastName: "Wilson",
      description: "Previously contacted. Follow-up required.",
      status: LeadStatus.Recycled,
      source: LeadSource.Email,
      phone: "+213555567890",
      email: "david.w@example.com",
      userID: "user-002",
      owner: null,
      creator: null,
      modifier: null,
      account: null,
      accountID: null,
      campaignId: null,
    },
    {
      id: "lead-006",
      firstName: "Jessica",
      lastName: "Taylor",
      description: "Not interested in the current offering.",
      status: LeadStatus.Dead,
      source: LeadSource.ColdCall,
      phone: "+213555678901",
      email: "jessica.t@example.com",
      userID: "user-001",
      owner: null,
      creator: null,
      modifier: null,
      account: null,
      accountID: null,
      campaignId: null,
    },
    {
      id: "lead-007",
      firstName: "Daniel",
      lastName: "Martinez",
      description: "Potential partner referral.",
      status: LeadStatus.New,
      source: LeadSource.Partner,
      phone: "+213555789012",
      email: "daniel.m@example.com",
      userID: "user-003",
      owner: null,
      creator: null,
      modifier: null,
      account: null,
      accountID: null,
      campaignId: null,
    },
    {
      id: "lead-008",
      firstName: "Olivia",
      lastName: "Anderson",
      description: "Responded to a recent marketing campaign.",
      status: LeadStatus.Qualified,
      source: LeadSource.Campaign,
      phone: "+213555890123",
      email: "olivia.a@example.com",
      userID: "user-002",
      owner: null,
      creator: null,
      modifier: null,
      account: null,
      accountID: null,
      campaignId: null,
    },
  ];
  async convert(id: string): Promise<string> {
    return "";
  }

  async create(input: CreateUpdateLeadDto): Promise<LeadDto> {
    return {} as LeadDto;
  }

  async delete(id: string): Promise<void> {}

  async get(id: string): Promise<LeadDto> {
    let lead =
      this.leads.find((l) => {
        l.id === id;
      }) ?? ({} as LeadDto);
    return lead;
  }

  async getList(input: LeadRequestDto): Promise<PagedResultDto<LeadDto>> {
    let result = [...this.leads];

    // Filtering
    if (input.filter?.trim()) {
      const filter = input.filter.toLowerCase();

      result = result.filter((lead) =>
        [
          lead.firstName,
          lead.lastName,
          lead.email,
          lead.phone,
          lead.description,
        ].some((value) => value?.toLowerCase().includes(filter)),
      );
    }

    // Sorting
    if (input.sorting) {
      const [field, direction] = input.sorting.trim().split(/\s+/);
      const descending = direction?.toLowerCase() === "desc";

      result.sort((a, b) => {
        const first = String(a[field as keyof LeadDto] ?? "");
        const second = String(b[field as keyof LeadDto] ?? "");

        return first.localeCompare(second) * (descending ? -1 : 1);
      });
    }

    // Pagination
    const totalCount = result.length;
    const skipCount = input.skipCount ?? 0;
    const maxResultCount = input.maxResultCount ?? 10;

    result = result.slice(skipCount, skipCount + maxResultCount);

    return {
      items: result,
      totalCount,
    };
  }

  async qualify(id: string): Promise<void> {}

  async update(id: string, input: CreateUpdateLeadDto): Promise<LeadDto> {
    return {} as LeadDto;
  }
}

export const leadsService = new FakeLeadsService();
