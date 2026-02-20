export enum Role {
  OWNER = 'OWNER',
  ADMIN = 'ADMIN',
  EDITOR = 'EDITOR',
  VIEWER = 'VIEWER',
}

export enum Platform {
  INSTAGRAM = 'INSTAGRAM',
  YOUTUBE = 'YOUTUBE',
  LINKEDIN = 'LINKEDIN',
}

export enum PostStatus {
  DRAFT = 'DRAFT',
  SCHEDULED = 'SCHEDULED',
  PUBLISHING = 'PUBLISHING',
  PUBLISHED = 'PUBLISHED',
  FAILED = 'FAILED',
}

export enum AssetType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  AUDIO = 'AUDIO',
  DOCUMENT = 'DOCUMENT',
}

export interface User {
  id: string;
  email: string;
  name?: string | null;
  avatarUrl?: string | null;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  avatarUrl?: string | null;
  plan: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkspaceMember {
  id: string;
  role: Role;
  joinedAt: Date;
  userId: string;
  workspaceId: string;
  user?: User;
  workspace?: Workspace;
}

export interface Channel {
  id: string;
  platform: Platform;
  platformAccountId: string;
  name: string;
  handle?: string | null;
  avatarUrl?: string | null;
  isActive: boolean;
  needsReauth: boolean;
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Post {
  id: string;
  status: PostStatus;
  content: Record<string, unknown>;
  scheduledAt?: Date | null;
  publishedAt?: Date | null;
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Asset {
  id: string;
  fileName: string;
  mimeType: string;
  size: number;
  type: AssetType;
  url: string;
  thumbnailUrl?: string | null;
  width?: number | null;
  height?: number | null;
  tags: string[];
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AnalyticsKpis {
  reach: number;
  impressions: number;
  engagement: number;
  engagementRate: number;
  followerGrowth: number;
  postsPublished: number;
}

export interface TimeSeriesDataPoint {
  date: string;
  instagram?: number;
  youtube?: number;
  linkedin?: number;
  total?: number;
}

export interface AiGenerationRequest {
  templateName: 'caption' | 'hashtag' | 'repurpose' | 'ab-variant';
  niche: string;
  tone: 'casual' | 'professional' | 'witty' | 'inspirational';
  content?: string;
  platform?: Platform;
}

export interface AiGenerationResult {
  variants: string[];
  templateName: string;
  tokensUsed?: number;
  modelUsed?: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  workspaceName: string;
}
