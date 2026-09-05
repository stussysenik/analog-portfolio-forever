import { Component, Input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";
import {
  injectContent,
  MarkdownComponent,
  type ContentFile,
} from "@analogjs/content";
import { featuredColorMap } from "../../lib/site";
import type { WorkAttributes } from "../../services/content";

@Component({
  selector: "app-work-detail",
  imports: [RouterLink, MarkdownComponent],
  templateUrl: "./[slug].page.html",
  styleUrls: ["./[slug].page.css"],
})
export default class WorkDetailPageComponent {
  @Input() slug?: string;
  protected featuredColorMap = featuredColorMap;

  private contentFile$ = injectContent<WorkAttributes>({
    param: "slug",
    subdirectory: "works",
  });
  private work$ = toSignal(this.contentFile$);

  protected get work(): ContentFile<WorkAttributes> | undefined {
    return this.work$() as ContentFile<WorkAttributes> | undefined;
  }

  workDate(work: ContentFile<WorkAttributes>): string {
    const { year, month } = work.attributes;
    return month ? `${year}.${String(month).padStart(2, "0")}` : `${year}`;
  }
}
