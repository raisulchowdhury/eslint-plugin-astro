import { RuleTester } from "eslint"
import * as astroESLintParser from "astro-eslint-parser"
import { getPlugin } from "../../../src/plugin.ts"

const plugin = getPlugin()
const tester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2020,
    sourceType: "module",
    parser: astroESLintParser,
  },
})

tester.run(
  "no-unsafe-inline-scripts (src with additional attributes)",
  plugin.rules["no-unsafe-inline-scripts"],
  {
    valid: [
      `<script src="/assets/app.js"></script>`,
      `<script></script>`,
    ],
    invalid: [
      {
        code: `<script src="/assets/app.js" type="module"></script>`,
        errors: [{ messageId: "unexpected" }],
      },
      {
        code: `<script src="/assets/app.js" nonce="abc"></script>`,
        errors: [{ messageId: "unexpected" }],
      },
    ],
  },
)
