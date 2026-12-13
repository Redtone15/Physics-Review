# Content schema

This document is the contract between content authors and the view layer. It applies to every file in `assets/js/data/topics/`.

## File and topic structure

Each topic is a classic JavaScript file loaded by `index.html` in syllabus order. The file registers exactly one object on `window.PR_TOPICS` under its topic id. Content files contain data only: no functions, DOM access, network calls or dependencies.

```js
window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-01"] = {
  id: "topic-01",
  number: 1,
  title: "Physical quantities and units",
  level: "AS",
  papers: [1, 2, 3],
  summary: ["…", "…"],
  subtopics: [
    {
      id: "t01-1",
      number: "1.1",
      title: "Physical quantities",
      blocks: []
    }
  ]
};
```

Every topic file starts with the `window.PR_TOPICS = window.PR_TOPICS || {};` line and stores its object with `window.PR_TOPICS["<topic id>"] = { … };`. The two lines are part of the contract; the loader order is fixed in `index.html` and must not be changed when editing content.

### Topic fields

| Field | Required | Type | Contract |
| --- | --- | --- | --- |
| `id` | Yes | string | Stable topic anchor, without `#`. |
| `number` | Yes | number | Syllabus topic number, `1`–`25`; the practical appendix uses `0`. |
| `title` | Yes | string | Official syllabus topic title in English. |
| `level` | Yes | string | `"AS"` for topics 1–11, `"AL"` for topics 12–25, `"AP"` for the practical appendix. |
| `papers` | Yes | number[] | Topics 1–11 use `[1, 2, 3]`; topics 12–25 use `[4, 5]`; the appendix uses `[3, 5]`. |
| `summary` | Yes | string[] | Three to eight concise summary statements for the completed chapter; `[]` is permitted only in an unfinished placeholder. |
| `subtopics` | Yes | object[] | Subtopics in syllabus order; `[]` is permitted only in an unfinished placeholder. |

### Subtopic fields

| Field | Required | Type | Contract |
| --- | --- | --- | --- |
| `id` | Yes | string | Stable, unique subtopic anchor, without `#`. |
| `number` | Yes | string | Syllabus subtopic number, such as `"1.1"`. |
| `title` | Yes | string | Subtopic title in English. |
| `blocks` | Yes | object[] | Ordered content blocks using only the five types below. |

## Block types

No other block type is part of the contract. Unknown types are omitted by the view layer.

### Paragraph: `p`

```js
{ type: "p", text: "Plain prose with optional $inline math$." }
```

| Field | Required | Type | Contract |
| --- | --- | --- | --- |
| `type` | Yes | string | Exactly `"p"`. |
| `text` | Yes | string | One paragraph. Inline math may use `$…$`; display math may use `$$…$$`. |

### Definition: `def`

```js
{ type: "def", term: "Term", text: "Definition text." }
```

| Field | Required | Type | Contract |
| --- | --- | --- | --- |
| `type` | Yes | string | Exactly `"def"`. |
| `term` | Yes | string | The defined term. |
| `text` | Yes | string | The definition. Math delimiters are supported. |

### Formula: `formula`

```js
{
  type: "formula",
  tex: "v = \\frac{s}{t}",
  label: "Average speed",
  units: "\\mathrm{m\\,s^{-1}}"
}
```

| Field | Required | Type | Contract |
| --- | --- | --- | --- |
| `type` | Yes | string | Exactly `"formula"`. |
| `tex` | Yes | string | Bare TeX for one display-mode equation. Do not include `$` or `$$`. |
| `label` | No | string | Short English formula name. Use an empty string when omitted. |
| `units` | No | string | Units as text or bare TeX, without delimiters. Use an empty string when omitted. |

Use `\htmlClass{accent}{…}` only for a keyword or symbol that requires accent emphasis.

### Fact list: `facts`

```js
{ type: "facts", items: ["First fact.", "Second fact with $math$."] }
```

| Field | Required | Type | Contract |
| --- | --- | --- | --- |
| `type` | Yes | string | Exactly `"facts"`. |
| `items` | Yes | string[] | Concise, independent facts. Math delimiters are supported. |

### Table: `table`

```js
{
  type: "table",
  head: ["Quantity", "Unit"],
  rows: [["Length", "$\\mathrm{m}$"]]
}
```

| Field | Required | Type | Contract |
| --- | --- | --- | --- |
| `type` | Yes | string | Exactly `"table"`. |
| `head` | Yes | string[] | Column headings. Math delimiters are supported. |
| `rows` | Yes | string[][] | Body rows in display order. Each row should have the same number of cells as `head`. Math delimiters are supported. |

## Mathematics

- Inline mathematics uses single-dollar delimiters: `$…$`.
- Display mathematics inside prose uses double-dollar delimiters: `$$…$$`.
- `formula.tex` always contains bare TeX and is rendered in display mode by the view layer.
- JavaScript string literals require escaped backslashes: write `"\\frac"` to produce the TeX command `\frac`.
- Do not use HTML to imitate mathematical notation.

## Identifiers and anchors

- Topic anchors use the topic `id`: `#topic-01` through `#topic-25`; the practical appendix uses `#appendix-practical`.
- Subtopic anchors use the subtopic `id`, for example `#t01-1`.
- Derive topic ids as `topic-` followed by a two-digit syllabus number.
- Derive ordinary subtopic ids as `t`, the two-digit topic number, `-`, and the subtopic sequence without zero padding: topic 1 uses `t01-1`, `t01-2`, and so on.
- Keep every id unique and stable once published. Links refer directly to these anchors.
- Navigation order is fixed by `assets/js/data/manifest.js`, not by content authors.

## Writing rules

- Write all content in English.
- Use concise reference prose, definitions, formulas, facts, and tables.
- Do not write introductions, motivational text, study advice, transitions, or filler.
- Do not present learning-outcome lists.
- Give each completed chapter a `summary` containing three to eight standalone summary statements.
- Preserve official syllabus numbering and titles.
- Keep one fact or idea per list item and one subject per paragraph.

## Prohibited content

Do not add exercises, practice questions, worked examples, quizzes, flashcards, self-assessment material, progress tracking, answer spaces, or placeholders/routes for any of these. Do not use emoji or Chinese text. Do not add new block types or fields to support prohibited content.
