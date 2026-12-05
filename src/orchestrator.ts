
import { Agent } from "@openai/agents";
import {
  researchAgent,
  seoAgent,
  contentAgent,
} from "./agents.js";

export const orchestrator = new Agent({
  name: "Marketing Director",

  instructions: `
    You manage a digital marketing agency.

    1. Understand the client's objectives.
    2. Delegate tasks to specialist agents.
    3. Combine their recommendations.
    4. Identify missing information.
    5. Produce an actionable marketing plan.

    Never invent business metrics.
  `,

  tools: [
    researchAgent.asTool({
      toolName: "market_research",
      toolDescription: "Analyze the business and market",
    }),

    seoAgent.asTool({
      toolName: "seo_strategy",
      toolDescription: "Develop an SEO strategy",
    }),

    contentAgent.asTool({
      toolName: "content_strategy",
      toolDescription: "Create marketing content",
    }),
  ],
});
