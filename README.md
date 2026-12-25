# Tool Tester

Check that an AI model picks the right tool from your MCP server. Like unit tests for tool choice.
Tools are listed and offered to the model, but never executed.

Built with [AI Connect](https://github.com/tensorpass/aiconnect): tests run on your own AI account.

## Structure

    web/
      src/core/       compare, case parsing, runner (no browser or network code)
      src/services/   AI Connect and MCP calls
      src/ui/         React components (HeroUI, Tailwind)
      src/samples/    test cases per industry
      test/           unit tests
    sample_server/    Python MCP servers: shop, law firm, real estate (fake data)

## Run

With [just](https://github.com/casey/just): `just setup` once, then `just dev`.
By hand:

Sample server (terminal 1):

    cd sample_server
    python -m venv .venv
    .venv\Scripts\python -m pip install -r requirements.txt
    .venv\Scripts\python server.py

Web page (terminal 2), Node 22 or later:

    cd web
    npm install
    npm run dev

Open http://localhost:5173, load tools, connect your AI, run tests.
Unit tests: `npm test`.

## OpenRouter

Click **Sign in with OpenRouter**. The model is `z-ai/glm-5.3:free`; set `OPENROUTER_MODEL` in `web/.env` to change it.
Free models allow 50 requests a day without credits, so keep "Runs per case" low.

## OpenAI

Copy `web/.env.example` to `web/.env`, add your key, restart `npm run dev`, click **Use OpenAI**.
The dev server adds the key, so it works only with `npm run dev`, not a deployed build.
This path calls OpenAI directly and does not use AI Connect.

## Test case format

    { "sentence": "Where is order 12?",
      "expected": { "tool": "check_order", "arguments": { "order_id": 12 } } }

`"tool": null` means the model should call nothing.

## Limits

- The server must use Streamable HTTP, allow this page's origin (CORS) and need no login.
- Each run is one model request, billed to your account.
- Web sign-in stores the credential in the browser's localStorage. Use a test account.
