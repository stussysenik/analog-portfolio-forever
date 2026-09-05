import { inject, Injectable } from "@angular/core";
import type { ContentFile } from "@analogjs/content";
import { injectContentFiles } from "@analogjs/content";

export interface WorkAttributes {
  title: string;
  year: number;
  month?: number;
  category: string;
  links?: { label: string; url: string }[];
  tools?: string[];
  featured?: string;
}

export interface PostAttributes {
  title: string;
  publishedAt: string;
  excerpt: string;
  tags?: string[];
}

export type WorkEntry = ContentFile<WorkAttributes> & { body?: string };
export type PostEntry = ContentFile<PostAttributes> & { body?: string };

const byYearDesc = (a: WorkEntry, b: WorkEntry) =>
  b.attributes.year - a.attributes.year ||
  (b.attributes.month ?? 0) - (a.attributes.month ?? 0);

const byDateDesc = (a: PostEntry, b: PostEntry) =>
  b.attributes.publishedAt.localeCompare(a.attributes.publishedAt);

@Injectable({ providedIn: "root" })
export class ContentService {
  private allFiles = injectContentFiles();

  getWorks(): WorkEntry[] {
    return this.allFiles
      .filter((f): f is WorkEntry => f.filename.includes("/works/"))
      .sort(byYearDesc);
  }

  getPosts(): PostEntry[] {
    return this.allFiles
      .filter((f): f is PostEntry => f.filename.includes("/blog/"))
      .sort(byDateDesc);
  }
}
