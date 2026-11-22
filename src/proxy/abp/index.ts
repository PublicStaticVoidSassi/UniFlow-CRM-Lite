export interface EntityDto<TKey> {
  id: TKey;
}
export interface FullAuditedEntityDto<Tkey> extends EntityDto<Tkey> {
  isDeleted?: boolean;
  deleterId?: string;
  deletionTime?: Date | string;
}

export interface PagedAndSortedResultRequestDto {
  sorting?: string;
  skipCount?: number;
  maxResultCount: number;
}
export interface PagedResultDto<TKey> {
  items: TKey[];
  totalCount: number;
}
export interface IdentityUserDto {
  tenantId?: string | null;
  userName?: string;
  name?: string;
  surname?: string;
  email?: string;
  emailConfirmed?: boolean;
  phoneNumber?: string;
  phoneNumberConfirmed?: boolean;
  isActive?: boolean;
  lockoutEnabled?: boolean;
  accessFailedCount?: number;
  lockoutEnd?: string | null;
  concurrencyStamp?: string;
  entityVersion?: number;
  lastPasswordChangeTime?: string | null;
}
