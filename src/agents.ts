
import { Agent } from "@openai/agents";

export const researchAgent = new Agent({
  name: "Research Agent",
  instructions: `
    You are a market research specialist.
    Analyze supplied business information.
    Identify opportunities and competitors.
    Clearly distinguish facts from assumptions.
  `,
});

export const seoAgent = new Agent({
  name: "SEO Agent",
  instructions: `
    You are a local SEO specialist.
    Develop keyword strategies, website
    recommendations and local SEO plans.
  `,
});

export const contentAgent = new Agent({
  name: "Content Agent",
  instructions: `
    You are a marketing content specialist.
    Generate blog topics, social media posts
    and advertising copy.
  `,
});
