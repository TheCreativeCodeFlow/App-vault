export type AppType = "mobile" | "web";

export type VaultApp = {
  id: string;
  slug: string;
  name: string;
  description: string;
  long_description: string | null;
  app_type: AppType;
  tech_stack: string[];
  preview_image_url: string | null;
  web_url: string | null;
  apk_path: string | null;
  version: string | null;
  is_published: boolean;
  updated_at: string;
};

export type AppStats = {
  app_id: string;
  total_visits: number;
  total_downloads: number;
};
