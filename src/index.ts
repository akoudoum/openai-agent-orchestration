
import "dotenv/config";
import { run } from "@openai/agents";
import { orchestrator } from "./orchestrator.js";

async function main() {
  const result = await run(
    orchestrator,
    `
      Create a 30-day digital marketing plan
      for a dental practice in Hyattsville, MD.

      Monthly budget: $1,000.

      Objectives:
      - Increase local visibility
      - Generate qualified leads
      - Improve patient acquisition
    `,
    { maxTurns: 15 }
  );

  console.log(result.finalOutput);
}

main().catch(console.error);
