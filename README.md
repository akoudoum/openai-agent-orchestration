# OpenAI Agent Orchestration

A TypeScript example that uses the OpenAI Agents SDK to generate a digital marketing plan. A marketing director agent coordinates specialist agents for market research, local SEO, and content strategy.

## Requirements

- Node.js 20 or newer
- An OpenAI API key

## Setup

1. From the project root, install dependencies:

   ```bash
   npm install @openai/agents dotenv zod tsx typescript @types/node
   ```

2. Create a `.env` file in the project root:

   ```dotenv
   OPENAI_API_KEY=your_api_key
   ```

## Run

From the project root, run:

```bash
npx tsx src/index.ts
```

The example creates a 30-day digital marketing plan for a dental practice in Hyattsville, MD, with a $1,000 monthly budget.

## How It Works

- `src/index.ts` loads environment variables and starts the orchestration run.
- `src/orchestrator.ts` defines the Marketing Director agent and exposes the specialist agents as tools.
- `src/agents.ts` defines the Research, SEO, and Content agents.
- The run is limited to 15 turns.

## Customize the Request

Edit the prompt passed to `run()` in `src/index.ts`. Replace the business, location, budget, and objectives to generate a plan for a different scenario.