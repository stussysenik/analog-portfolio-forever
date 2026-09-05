import { ApplicationConfig, provideBrowserGlobalErrorListeners } from "@angular/core";
import { provideFileRouter } from "@analogjs/router";
import { provideContent, withMarkdownRenderer } from "@analogjs/content";

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideFileRouter(),
    provideContent(withMarkdownRenderer()),
  ],
};
