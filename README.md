# legal.chapmandigital.ai

CD-AI legal documents, published at https://legal.chapmandigital.ai by Chapman Digital LLC.

| URL | Source |
| --- | --- |
| `/` | `src/pages/index.astro` (document list, summaries in `src/config.ts`) |
| `/terms/` | `src/content/docs/terms.mdx` (CD-AI Terms of Service) |
| `/privacy/` | `src/content/docs/privacy.mdx` (CD-AI Privacy Policy) |
| `/acceptable-use/` | `src/content/docs/acceptable-use.mdx` (CD-AI Acceptable Use Policy) |
| `/cookies/` | `src/content/docs/cookies.mdx` (CD-AI Cookie & Tracking Notice) |
| `/subprocessors/` | `src/content/docs/subprocessors.mdx` (CD-AI Subprocessors) |
| `/accessibility/` | `src/content/docs/accessibility.mdx` (CD-AI Accessibility Statement) |

Contact details live in `src/config.ts` and appear on every page through `src/components/ContactBlock.astro`.

These pages moved here from chapmandigital.com. The old URLs there (`/cd-ai-terms/`, `/cd-ai-privacy-policy/`) redirect to this site with 301s.

## Editing a policy

1. Edit the `.mdx` file in `src/content/docs/`.
2. Update the `updated` line in its frontmatter and the date lines at the top of the document. Add a line to its version history.
3. For material changes, give users notice before the new version takes effect (the Privacy Policy promises this in its "Changes to this policy" section).

Before publishing, resolve every open item and have counsel review the documents:

```bash
grep -rnE "\[(CONFIRM|DECISION)" src
```

## Develop and deploy

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # static output in dist/
```

Deployed on Cloudflare Workers (static assets, configured in `wrangler.toml`): build command `npm run build`, deploy command `npx wrangler deploy`, custom domain `legal.chapmandigital.ai`. `public/_redirects` and `public/_headers` are applied by Workers static assets.
