import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { profile, socialLinks, featuredColorMap } from "../lib/site";
import { ContentService, type WorkEntry, type PostEntry } from "../services/content";

@Component({
  selector: "app-home",
  imports: [RouterLink],
  templateUrl: "./index.page.html",
  styleUrls: ["./index.page.css"],
})
export default class HomePageComponent {
  protected profile = profile;
  protected socialLinks = socialLinks;
  protected featuredColorMap = featuredColorMap;

  private content = inject(ContentService);
  protected works = this.content.getWorks();
  protected posts = this.content.getPosts();

  get bioLines(): string[] {
    return this.profile.longBio.split(/\n+/).filter(Boolean);
  }

  workDate(work: WorkEntry): string {
    return work.attributes.month
      ? `${work.attributes.year}.${String(work.attributes.month).padStart(2, "0")}`
      : `${work.attributes.year}`;
  }
}
