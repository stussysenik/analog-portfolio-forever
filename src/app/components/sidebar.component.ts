import { Component, Input, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { profile, socialLinks } from "../lib/site";
import { navLink } from "../lib/cva";

@Component({
  selector: "app-sidebar",
  imports: [RouterLink],
  templateUrl: "./sidebar.component.html",
  styleUrls: ["./sidebar.component.css"],
})
export class SidebarComponent {
  @Input() activePath = "/";
  protected profile = profile;
  protected socialLinks = socialLinks;

  nav = [
    { route: "/", label: "Works" },
    { route: "/talks", label: "Talks" },
    { route: "/blog", label: "Blog" },
    { route: "/cv", label: "CV" },
    { route: "/process", label: "Process" },
  ];

  navClass(route: string) {
    return navLink(this.activePath === route);
  }

  isActive(route: string) {
    return this.activePath === route;
  }
}
