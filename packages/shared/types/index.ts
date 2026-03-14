// ─── Enums ────────────────────────────────────────────────────────────────────

export enum Role {
  OWNER = 'OWNER',
  EDITOR = 'EDITOR',
  VIEWER = 'VIEWER',
}

export enum BlockType {
  PARAGRAPH = 'paragraph',
  HEADING_1 = 'heading1',
  HEADING_2 = 'heading2',
  HEADING_3 = 'heading3',
  BULLETED_LIST = 'bulletedList',
  NUMBERED_LIST = 'numberedList',
  TODO = 'todo',
  CODE = 'code',
  QUOTE = 'quote',
  DIVIDER = 'divider',
  IMAGE = 'image',
}

export enum ActivityType {
  DOCUMENT_CREATED = 'DOCUMENT_CREATED',
  DOCUMENT_EDITED = 'DOCUMENT_EDITED',
  DOCUMENT_COMMENTED = 'DOCUMENT_COMMENTED',
  MEMBER_JOINED = 'MEMBER_JOINED',
}

// ─── User ─────────────────────────────────────────────────────────────────────

export interface UserDto {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  createdAt: string;
}

// ─── Workspace ────────────────────────────────────────────────────────────────

export interface WorkspaceDto {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
}

export interface MembershipDto {
  userId: string;
  workspaceId: string;
  role: Role;
  joinedAt: string;
  user: UserDto;
}

// ─── Document ─────────────────────────────────────────────────────────────────

export interface DocumentDto {
  id: string;
  title: string;
  workspaceId: string;
  parentId?: string;
  order: number;
  icon?: string;
  coverImage?: string;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BlockDto {
  id: string;
  documentId: string;
  type: BlockType;
  content: Record<string, unknown>;
  order: number;
  createdAt: string;
}

// ─── Comments ─────────────────────────────────────────────────────────────────

export interface CommentDto {
  id: string;
  documentId: string;
  blockId: string;
  authorId: string;
  author: UserDto;
  text: string;
  resolved: boolean;
  anchorStart: number;
  anchorEnd: number;
  createdAt: string;
  replies: ReplyDto[];
}

export interface ReplyDto {
  id: string;
  commentId: string;
  authorId: string;
  author: UserDto;
  text: string;
  createdAt: string;
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export interface ActivityDto {
  id: string;
  type: ActivityType;
  userId: string;
  user: UserDto;
  workspaceId: string;
  documentId?: string;
  meta?: Record<string, unknown>;
  createdAt: string;
}

// ─── API Envelope ─────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  error?: string;
  meta?: {
    nextCursor?: string;
    total?: number;
  };
}
