import { Component, inject } from "@angular/core";
import { ThemeService } from "../services/theme.service";
import { btn } from "../lib/cva";

@Component({
  selector: "app-theme-toggle",
  templateUrl: "./theme-toggle.component.html",
})
export class ThemeToggleComponent {
  private themeService = inject(ThemeService);
  protected theme = this.themeService.theme;

  cycle() {
    this.themeService.cycle();
  }

  get btnClass() {
    return btn({ intent: "outline", size: "sm" });
  }
}
