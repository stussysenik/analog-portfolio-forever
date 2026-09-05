import { Component, Input, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";
import {
  injectContent,
  MarkdownComponent,
  type ContentFile,
} from "@analogjs/content";
import type { PostAttributes } from "../../services/content";

@Component({
  selector: "app-blog-post",
  imports: [RouterLink, MarkdownComponent],
  templateUrl: "./[slug].page.html",
  styleUrls: ["./[slug].page.css"],
})
export default class BlogPostPageComponent {
  @Input() slug?: string;

  private contentFile$ = injectContent<PostAttributes>({
    param: "slug",
    subdirectory: "blog",
  });
  protected post = toSignal(this.contentFile$);
}
