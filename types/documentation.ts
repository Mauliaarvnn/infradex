
export type DocumentationCategory =
  | "server"
  | "network"
  | "security"
  | "configuration"
  | "topology"
  | "maintenance"
  | "general";

export type DocumentationRecordStatus =
  | "draft"
  | "published"
  | "archived";

export interface Documentation {
  id: string;
  code: string;
  title: string;
  category: DocumentationCategory;
  description: string;
  branchId: string;
  deviceId?: string;
  documentDate: string;
  author: string;
  status: DocumentationRecordStatus;
  createdAt: string;
  updatedAt: string;
}
