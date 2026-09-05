import { Component, inject } from "@angular/core";
import { FontService } from "../services/font.service";
import { btn } from "../lib/cva";

@Component({
  selector: "app-font-toggle",
  templateUrl: "./font-toggle.component.html",
})
export class FontToggleComponent {
  private fontService = inject(FontService);
  protected font = this.fontService.font;

  cycle() {
    this.fontService.cycle();
  }

  get btnClass() {
    return btn({ intent: "outline", size: "sm" });
  }
}
