# Northdesk AI

A portfolio concept site for a fictional agency that builds AI agents. The chat agent and the lead form are real.

Built with Next.js, React, Tailwind CSS, the Vercel AI SDK and HubSpot Forms.

## Setup

You need Node 26 and Yarn 1.22.

```bash
yarn install
cp .env.example .env.local   # skip this if you already have .env.local
yarn dev
```

Then open http://localhost:3000.

## Environment variables

All of them are used on the server only.

| Name | What it does |
|---|---|
| `LLM_PROVIDER` | `groq` (default), `openai` or `openrouter` |
| `LLM_MODEL` | Main model. On Groq the default is `openai/gpt-oss-120b` |
| `LLM_FALLBACK_MODEL` | Used when the main model is busy or fails. On Groq the default is `openai/gpt-oss-20b` |
| `LLM_API_KEY` | Key for the provider. If empty, `GROQ_API_KEY`, `OPENAI_API_KEY` or `OPENROUTER_API_KEY` is used |
| `HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_GUID` | The HubSpot form that receives leads |

## Where things are

- `src/content/`: all site copy. The pages and the chat agent read the same files, so a change here updates both
- `src/content/knowledge.ts`: turns the content into the text the agent answers from
- `src/lib/chat-prompt.ts`: the agent's rules
- `src/components/chat/`: the shared conversation, chat panel and launcher
- `src/components/lead-form.tsx`: the form used on `/contact` and in the chat
- `src/app/api/chat`, `src/app/api/lead`: server routes
- `src/app/globals.css`: theme variables

## Good to know

- The values in `companySizes` (`src/content/contact.ts`) must match the internal values of the HubSpot dropdown.
- Rate limits are kept in memory, so they reset when a server instance restarts. Use a shared store such as Redis for a strict limit.

## Credits

Theme: [Darkmatter](https://21st.dev/community/themes/darkmatter). The hero layout and pipeline are adapted from [this 21st.dev component](https://21st.dev/@themeocean/components/ai-automation-agency-hero-with-interactive-agent-pipeline).
