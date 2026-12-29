type ProjectData = {
  slug: string; // used in the URL
  title: string; // display name
  publishedAt: Date;
  stack: readonly string[];
  summary: string;
  process?: string;
  reflection?: string;
};

export class Project {
  declare readonly slug: string;
  declare readonly title: string;
  declare readonly publishedAt: Date;
  declare readonly stack: readonly string[];
  declare readonly summary: string;
  declare readonly process?: string;
  declare readonly reflection?: string;

  constructor(data: ProjectData) {
    Object.assign(this, data);
  }
}