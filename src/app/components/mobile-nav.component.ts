import { Component, Input } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-mobile-nav",
  imports: [RouterLink],
  templateUrl: "./mobile-nav.component.html",
  styleUrls: ["./mobile-nav.component.css"],
})
export class MobileNavComponent {
  @Input() activePath = "/";

  nav = [
    { route: "/", label: "Works", icon: "▦" },
    { route: "/talks", label: "Talks", icon: "▤" },
    { route: "/blog", label: "Blog", icon: "▣" },
    { route: "/cv", label: "CV", icon: "▥" },
    { route: "/process", label: "Process", icon: "▧" },
  ];

  isActive(route: string) {
    return this.activePath === route;
  }
}
