# dsh-plugin-kavel-studio

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card.

`dsh-plugin-kavel-studio` is an MIT-licensed [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (`dsh`) plugin that wires `dsh` directly into Kavel's hosted Streamable HTTP MCP server (`https://www.kavel.ai/api/mcp`) and bundles three focused workflow skills (`get-started`, `generate-video`, and `image-and-gif-tools`). It is configuration and skill text only — zero runtime dependencies.

## Install

Requires DeepSeek Harness `0.3.0-rc.5` or later.

```sh
dsh plugin add https://github.com/CodeByJJ/dsh-plugin-kavel-studio
```

Or add it from the DeepSeek Harness UI under **Plugins → Add plugin**.

## Configure `KAVEL_API_KEY`

1. Open **Plugins → Connectors** in DeepSeek Harness and select the `kavel` connector.
2. Paste your Kavel API token into `KAVEL_API_KEY` and save.
3. Ask your agent to run the `get-started` skill to verify connectivity against `https://www.kavel.ai/api/mcp`.

## Bundled Skills (3)

| Skill | Purpose |
|---|---|
| `get-started` | Verifies the `kavel` Streamable HTTP MCP connector and inspects live capabilities via OpenAPI 3.1. |
| `generate-video` | Structures 4K text-to-video and photo-to-video prompts with camera motion, aspect ratio, and native audio cues. |
| `image-and-gif-tools` | Prepares AI image prompts, stencil layouts, and frame-extraction workflows. |

## Browser Workflows & Machine-Readable Endpoints

- Collaborative celebration cards: [group birthday card](https://www.kavel.ai/group-birthday-card)
- Frame-by-frame GIF extraction: [gif splitter](https://www.kavel.ai/free/gif-splitter)
- Core studios & new pages:
  - https://www.kavel.ai/
  - https://www.kavel.ai/video
  - https://www.kavel.ai/image
  - https://www.kavel.ai/music
  - https://www.kavel.ai/free
  - https://www.kavel.ai/pricing
  - https://www.kavel.ai/video/photo-to-video-ai
  - https://www.kavel.ai/image/nano-banana-3
  - https://www.kavel.ai/image/seedream-5-5
  - https://www.kavel.ai/image/stencil-maker
- API & discovery contracts:
  - https://www.kavel.ai/api/v1/openapi.json
  - https://www.kavel.ai/api/mcp
  - https://www.kavel.ai/llms.txt

## Related Open Artifacts

- https://www.bestpractices.dev/en/projects/19038
- https://smith.langchain.com/hub/kavel/kavel-video-storyboard-prompt
- https://openprompthub.io/kavel/kavel-stencil-maker-workflow
- https://kavel-video-studio.boomurl.me/

## Verify Locally

```sh
npm test
```

## License

MIT
