import { RuleTester } from "eslint"
import rule from "../../../src/rules/no-exports-from-components.ts"
import { loadTestCases, unIndent } from "../../utils/utils.ts"
import * as astroESLintParser from "astro-eslint-parser"

const tester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2020,
    sourceType: "module",
  },
})

tester.run(
  "no-exports-from-components",
  rule as any,
  loadTestCases("no-exports-from-components"),
)

tester.run("no-exports-from-components allowExportNames", rule as any, {
  valid: [
    {
      filename: "test.astro",
      code: unIndent`
        ---
        export const Route = 1
        ---
        <div />
      `,
      options: [{ allowExportNames: ["Route"] }],
      languageOptions: { parser: astroESLintParser },
    },
    {
      filename: "test.astro",
      code: unIndent`
        ---
        const Route = 1
        export { Route }
        ---
        <div />
      `,
      options: [{ allowExportNames: ["Route"] }],
      languageOptions: { parser: astroESLintParser },
    },
  ],
  invalid: [
    {
      filename: "test.astro",
      code: unIndent`
        ---
        export const Other = 1
        ---
        <div />
      `,
      options: [{ allowExportNames: ["Route"] }],
      errors: [{ messageId: "disallowExport" }],
      languageOptions: { parser: astroESLintParser },
    },
  ],
})
