import { Injectable, effect, signal } from "@angular/core";

export type Theme = "minimal" | "bw" | "terminal" | "darkroom";

const THEMES: Theme[] = ["minimal", "bw", "terminal", "darkroom"];
const STORAGE_KEY = "theme";

@Injectable({ providedIn: "root" })
export class ThemeService {
  readonly theme = signal<Theme>("minimal");

  constructor() {
    effect(() => {
      const t = this.theme();
      if (typeof document !== "undefined") {
        document.documentElement.dataset["theme"] = t;
      }
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(STORAGE_KEY, t);
      }
    });
  }

  init(): void {
    if (typeof localStorage !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
      if (stored && THEMES.includes(stored)) {
        this.theme.set(stored);
        return;
      }
    }
    this.theme.set("minimal");
  }

  cycle(): void {
    const i = (THEMES.indexOf(this.theme()) + 1) % THEMES.length;
    this.theme.set(THEMES[i]);
  }
}
