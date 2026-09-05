import { Component, OnInit, inject } from "@angular/core";
import { Router, RouterLink, RouterOutlet } from "@angular/router";
import { profile } from "./lib/site";
import { ThemeService } from "./services/theme.service";
import { FontService } from "./services/font.service";
import { SidebarComponent } from "./components/sidebar.component";
import { MobileNavComponent } from "./components/mobile-nav.component";
import { ThemeToggleComponent } from "./components/theme-toggle.component";
import { FontToggleComponent } from "./components/font-toggle.component";

@Component({
  selector: "app-root",
  imports: [
    RouterOutlet,
    RouterLink,
    SidebarComponent,
    MobileNavComponent,
    ThemeToggleComponent,
    FontToggleComponent,
  ],
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"],
})
export class AppComponent implements OnInit {
  protected profile = profile;
  private themeService = inject(ThemeService);
  private fontService = inject(FontService);
  private router = inject(Router);

  ngOnInit(): void {
    this.themeService.init();
    this.fontService.init();
  }

  get activePath(): string {
    return this.router.url;
  }

  get year(): number {
    return new Date().getFullYear();
  }
}
