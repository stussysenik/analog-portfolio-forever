import { Component } from "@angular/core";

interface Experience {
  t: string;
  o: string;
  l: string;
  p: string;
}

@Component({
  selector: "app-cv",
  templateUrl: "./cv.page.html",
  styleUrls: ["./cv.page.css"],
})
export default class CvPageComponent {
  languages = ["EN · Native", "中文 · Native", "CZ · Fluent", "DE · Conversational"];

  experience: Experience[] = [
    { t: "AI/ML Growth Product Design Engineer", o: "Attendu", l: "Prague", p: "2026-02 – present" },
    { t: "Growth Hacker", o: "@WAVELENGTH RADIO", l: "New York", p: "2024-09 – present" },
    { t: "Business Development Translator", o: "Dahua Technology", l: "Budapest", p: "2025-10 – 2026-02" },
    { t: "Simultaneous Translator", o: "RIWAY International", l: "Singapore", p: "2021-01 – 2022-03" },
    { t: "Project Program Coordinator", o: "Flip Makers", l: "Remote", p: "2020-03 – 2021-03" },
    { t: "Jr Frontend Engineer", o: "Attendu", l: "Prague", p: "19-05 – 19-08" },
    { t: "Steadicam Operator & Location Scout", o: "IMAGE.IN / EU", l: "Prague", p: "18-12 – 19-05" },
  ];

  education: Experience[] = [
    { t: "Engineering Technology", o: "The Cooper Union", l: "New York, NY", p: "2022-09 – 2025-05" },
    { t: "AAS, Film Production", o: "FAMU", l: "Prague", p: "2021-07 – 2022-07" },
  ];

  awards: Experience[] = [
    { t: "#1 Product of the Day", o: "Product Hunt · 2025-09", l: "", p: "Attendu" },
  ];
}
