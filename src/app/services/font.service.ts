import { Injectable, effect, signal } from "@angular/core";

export type Font = "public" | "mono" | "serif";

const FONTS: Font[] = ["public", "mono", "serif"];
const STORAGE_KEY = "preferred-font";

@Injectable({ providedIn: "root" })
export class FontService {
  readonly font = signal<Font>("public");

  constructor() {
    effect(() => {
      const f = this.font();
      if (typeof document !== "undefined") {
        document.documentElement.dataset["font"] = f;
      }
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(STORAGE_KEY, f);
      }
    });
  }

  init(): void {
    if (typeof localStorage !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY) as Font | null;
      if (stored && FONTS.includes(stored)) {
        this.font.set(stored);
        return;
      }
    }
    this.font.set("public");
  }

  cycle(): void {
    const i = (FONTS.indexOf(this.font()) + 1) % FONTS.length;
    this.font.set(FONTS[i]);
  }
}
