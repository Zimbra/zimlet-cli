# Style rules for the Zimlet documentation

Section 9 of the writing rules in [write-doc.md](../write-doc.md). Read it in full together with that file. These rules apply with section 2. The section numbers are the same as in `write-doc.md`.

## 9. Style

These rules decide how a page reads.

- Lead with the outcome. Open a page, a section and a step with what the reader gets or does, then give the detail.
- Do not talk about the page. Do not write "This page gives you…", "This section explains…" or "In this example…". Say the thing itself.
- Do not restate a diagram or an example in prose. The text adds what the picture or code cannot show, such as the reason, the condition or the next step. No "In words:" paragraph.
- Do not name internal tools, repositories, source files or code paths. Say what the reader sees or does.
- Keep sentences short, about 25 words at most, with one idea each. Split a sentence that stacks clauses. Avoid chains of "which" and "that"; use two sentences.
- Use at most one admonition per section. Use none when a plain sentence is enough. An admonition holds one point.
- Choose the admonition by what it does. `WARNING` is for what can break a Zimlet or a server. `NOTE` is for information that the reader needs to avoid a wrong assumption. `TIP` is for optional advice that the reader can skip without the task failing, such as a faster way to check a result, an alternative way to do the same thing, or a setting that helps while testing.
- Write a `TIP` as one short paragraph, in the words of the page, with the label `TIP:` in front. Do not turn the main instruction of a section, a step or a risk into a `TIP`. Do not put a `TIP` on a reference member page: a recommendation there is a plain bullet in `Usage notes` (section 3 of [types.md](./types.md)). Do not put a `TIP` next to another admonition.
- Keep a concept page to about one screen of text. Put a mechanism, an option list or an edge case on the page where the reader needs it, and link to it.
- Put the most common case first. Mention an exception only when the reader can hit it at this point.
- Use the same words for the same thing throughout, and the same order for parallel items.
- Name the build tool `Zimlet CLI`, and use `zimlet` only for the command that you type. Write `the Zimlet CLI`, `Zimlet CLI 20.0.0` and `a version of the Zimlet CLI`, never `the zimlet tool`, `the Zimlet tool`, `` `zimlet` 20.0.0 `` or a bare `the tool` that could also mean the Modern UI or another tool. Keep `zimlet build`, `the zimlet command` and the package name `@zimbra/zimlet-cli` as they are. The `zimlet` block of `src/intl/en_US.json` is the name entry of a Zimlet, not the tool.
- Use a professional, neutral tone in titles, headings and text: complete, courteous sentences, no slang, no blunt or dismissive phrasing, no greetings or filler such as "Welcome" or "Let's get started", and no titles that are bare nouns. Name a page for what it is (`Zimlet developer guide`, not `Zimlet`).
- Do not break words with hyphens. Never type a hyphen, soft hyphen (`&shy;`) or line break inside a word to fit a line. The site turns off automatic hyphenation (`documentation/supplemental-ui/css/site-extra.css`), so a word always stays whole. Hyphens belong only in real compound words, such as `self-signed`.
