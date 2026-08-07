---
title: "astro/no-unsafe-inline-scripts"
description: "disallow unsafe inline `<script>` elements to encourage CSP-safe patterns"
since: "v1.4.0"
---

# astro/no-unsafe-inline-scripts

> disallow unsafe inline `<script>` elements to encourage CSP-safe patterns

## 📖 Rule Details

Astro processes and bundles `<script>` elements that have no attributes other than an optional `src`, so those scripts do not require `script-src 'unsafe-inline'` in your Content Security Policy. Adding another attribute makes the script inline in Astro; those scripts may require CSP allowances and are checked by this rule.

<ESLintCodeBlock>

<!--eslint-skip-->

```astro

---
/* eslint astro/no-unsafe-inline-scripts: "error" */
---

  {/* ✓ GOOD: processed and bundled by Astro */}
  <button id="btn">Click</button>
  <script>
    console.log('bundled')
  </script>

  {/* ✓ GOOD: processed and bundled by Astro */}
  <script src="/assets/app.js"></script>

  {/* ✗ BAD: additional attributes make the script inline */}
  <script type="module">
    console.log('inline module')
  </script>

  {/* ✓ GOOD */}
  <script type="application/ld+json">
    {JSON.stringify({"@context": "https://schema.org", "@type": "Thing"})}
  </script>

```

</ESLintCodeBlock>

## 🔧 Options

```json
{
  "astro/no-unsafe-inline-scripts": [
    "warn",
    {
      "allowDefineVars": false,
      "allowModuleScripts": false,
      "allowNonExecutingTypes": ["application/ld+json", "application/json"],
      "allowNonce": false
    }
  ]
}
```

- `allowDefineVars` (default: `false`): allows inline `<script define:vars={...}>`. Set to `true` to allow scripts with `define:vars`.
- `allowModuleScripts` (default: `false`): allows inline `<script type="module">`.
- `allowNonExecutingTypes` (default includes JSON/JSON-LD): allows non-executing types.
- `allowNonce` (default: `false`): allows inline scripts with a `nonce` attribute (for CSP nonce deployments).

## 🔇 When Not To Use It

If your project allows inline scripts (e.g., CSP with nonces), you may disable this rule or adjust options.

## 📚 Further Reading

- [OWASP: Cross Site Scripting (XSS) Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) <!-- Official OWASP reference -->
- [Astro Docs: Client-Side Scripts](https://docs.astro.build/en/guides/client-side-scripts/) <!-- Official Astro docs -->
- [CSP Guide: `unsafe-inline` explanation](https://content-security-policy.com/unsafe-inline/) <!-- CSP reference -->

## 🚀 Version

This rule was introduced in eslint-plugin-astro v1.4.0

## 🔍 Implementation

- [Rule source](https://github.com/ota-meshi/eslint-plugin-astro/blob/main/src/rules/no-unsafe-inline-scripts.ts)
- [Test source](https://github.com/ota-meshi/eslint-plugin-astro/blob/main/tests/src/rules/no-unsafe-inline-scripts.ts)
- [Test fixture sources](https://github.com/ota-meshi/eslint-plugin-astro/tree/main/tests/fixtures/rules/no-unsafe-inline-scripts)
