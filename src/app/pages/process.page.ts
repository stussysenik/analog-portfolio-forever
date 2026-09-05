import { Component } from "@angular/core";

interface Step {
  n: string;
  t: string;
  d: string;
}

@Component({
  selector: "app-process",
  templateUrl: "./process.page.html",
  styleUrls: ["./process.page.css"],
})
export default class ProcessPageComponent {
  steps: Step[] = [
    { n: "01", t: "Research & Discovery", d: "Deep dive into the problem space. Understand constraints, audit existing solutions, identify opportunities." },
    { n: "02", t: "Prototype & Explore", d: "Rapid iteration through code sketches, visual experiments, and technical proof-of-concepts." },
    { n: "03", t: "Refine & Polish", d: "Transform rough prototypes into production-ready artifacts. Details matter." },
    { n: "04", t: "Ship & Document", d: "Deploy to the world. Write about the journey. Share the source." },
  ];
}
