---
name: get-started
description: "Verify the Kavel hosted MCP connector in DeepSeek Harness, inspect available AI video and image endpoints via Kavel's public OpenAPI 3.1 schema, and confirm KAVEL_API_KEY setup."
---

# Get started with Kavel Studio

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card.

Use this skill when the user wants to verify their `kavel` MCP connector in DeepSeek Harness or inspect available models and parameters before generating media.

## Steps

1. **Check the connector**: Confirm the `kavel` Streamable HTTP MCP server (`https://www.kavel.ai/api/mcp`) is enabled under **Plugins → Connectors** with a valid `KAVEL_API_KEY` token.
2. **Inspect live capabilities**: Read Kavel's machine-readable catalog at https://www.kavel.ai/llms.txt and OpenAPI 3.1 schema at https://www.kavel.ai/api/v1/openapi.json before proposing tool parameters.
3. **Choose the right next skill**:
   - Use `generate-video` for 4K text-to-video, photo-to-video, and native audio storyboard prompts.
   - Use `image-and-gif-tools` for still-image prompts, stencil cutouts, and GIF frame workflows.
