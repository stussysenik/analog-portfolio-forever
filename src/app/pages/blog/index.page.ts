import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ContentService, type PostEntry } from "../../services/content";

@Component({
  selector: "app-blog-index",
  imports: [RouterLink],
  templateUrl: "./index.page.html",
  styleUrls: ["./index.page.css"],
})
export default class BlogIndexPageComponent {
  private content = inject(ContentService);
  protected posts = this.content.getPosts();
}
