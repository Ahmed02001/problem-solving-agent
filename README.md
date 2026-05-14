# Planning Agent

A minimal Node.js planning agent that uses OpenAI's Chat Completions API to break down a coding task into steps, execute each step through follow-up prompts, and summarize the results.

## Project Files

- `PlaningAgent.js` — main script that initializes OpenAI, sends planning prompts, executes individual plan steps, and prints a final report.
- `package.json` — project metadata and dependencies.

## Requirements

- Node.js 18+ (with native ES module support)
- An OpenAI API key

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root with your OpenAI API key:

```env
OPENAI_API_KEY=sk-...
```

3. Make sure `package.json` has `type: "module"` for ESM support.

## Run

Execute the agent:

```bash
node PlaningAgent.js
```

The script currently sends a hardcoded example coding task to the OpenAI model and logs:

- planning steps
- per-step execution results
- a final combined summary

## Notes

- The project uses `openai` v6.x and `dotenv` for environment loading.
- `PlaningAgent.js` is structured to:
  - create a JSON-only planning prompt
  - parse the planner response
  - iterate over each step with follow-up requests
  - combine results into a final summary
- This is a simple prototype and does not yet include error handling for malformed OpenAI responses.

## Extend

To adapt this project:

- replace the hardcoded example task in `PlaningAgent.js`
- add error handling around `JSON.parse`
- add a CLI input option for dynamic tasks
- add a `start` script to `package.json` if desired
