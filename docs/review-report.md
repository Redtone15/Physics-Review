# Review report

## Architecture conversion (ES module → classic scripts)

The site originally loaded its scripts as ES modules. In that form, opening `index.html` directly from disk fails in current browsers: module scripts are fetched with CORS semantics and a `file://` page has an opaque origin, so the browser refuses to load them. Users asked to be able to double-click `index.html`. The site now uses classic scripts plus a small set of global registries, and KaTeX is loaded from the vendored folder through a plain stylesheet link and two classic script tags, so the page renders from `file://` with no server and no console errors.

Changed files: `index.html` (strict script order and static KaTeX stylesheet), `assets/js/data/topics/*.js` (26 files; each registers its object on `window.PR_TOPICS`), `assets/js/data/manifest.js` (`window.PR_MANIFEST`), `assets/js/data/schema.js` (`window.PR_SCHEMA`), `assets/js/html.js` (`window.PR_HTML`), `assets/js/render.js` (`window.PR_RENDER.renderAll`), `assets/js/math.js` (`window.PR_MATH`), `assets/js/nav.js` (`window.PR_NAV.init`), `assets/js/print.js` (`window.PR_PRINT.init`), `assets/js/main.js` (boot sequence), `docs/content-schema.md` and `README.md`.

Losslessness: the 26 topic files were regenerated from the parsed data objects with `JSON.stringify(object, null, 2)`, never by text substitution. Each regenerated file was executed in a clean `vm` context and compared with the original object: 26/26 identical. A second, independent comparison against the pre-migration backups also returned 26/26 identical. Content values, field names, block types and official 2025–2027 subtopic numbers are unchanged.

Verification on the converted site:

- `file:///D:/IdealProject/Physics%20Review/index.html` (double-click equivalent): 26 chapters, 80 subtopics, 2 sidebar groups, 26 chapter links, 1721 KaTeX nodes, 0 `katex-error`, 0 raw `$` text nodes, 0 console errors or warnings, KaTeX fonts loaded.
- The same page over HTTP: identical counts and 0 console errors or warnings.
- 1440 / 700 / 390 / 360 px viewports: `document.scrollingElement.scrollWidth` never exceeded `window.innerWidth`.
- Anchor jumps, mobile drawer (open, ESC, anchor close, focus return), reduced-motion (no smooth scroll, no transitions) and single-chapter print (white page, black text, only the requested chapter) all passed.

### A9 conclusion

Pass. The page now renders completely when `index.html` is double-clicked, and the repository's own source no longer contains module-script markup or module-syntax keywords. The only third-party script bundles are the vendored KaTeX files, which are UMD builds.

## Numbering normalisation

Source of truth: Cambridge International AS & A Level Physics 9702 syllabus for 2025–2027, version 2 (October 2026), subject content. Official PDF: <https://www.cambridgeinternational.org/Images/664565-2025-2027-syllabus.pdf>. The heading list used for the check was extracted from the PDF text (section 3, "Subject content").

Rule applied: only `subtopics[].number`, `subtopics[].id`, subtopic grouping and the titles of rebuilt subtopics were changed. No block text was rewritten, shortened or dropped; merged blocks were appended to the target subtopic, preserving their original order and wording.

### Files changed by this task

| File | Before | After | Action |
| --- | --- | --- | --- |
| `topic-01.js` | 1.1, 1.2, 1.3, 1.4, 1.5 | 1.1, 1.2, 1.3, 1.4 | 1.5 "Homogeneity of units" merged into 1.2 "SI units"; `t01-5` removed. |
| `topic-02.js` | 2.1, 2.2, 2.3 | 2.1 | 2.2 "Motion graphs" and 2.3 "Free fall and projectile motion" merged into 2.1 "Equations of motion"; `t02-2`, `t02-3` removed. |
| `topic-03.js` | 3.1, 3.2, 3.3, 3.4 | 3.1, 3.2, 3.3 | Regrouped to the official split: 3.1 = old 3.1 + old 3.2 ("Momentum and Newton's laws of motion"), 3.2 = old 3.4 "Non-uniform motion", 3.3 = old 3.3 ("Linear momentum and its conservation"). `t03-4` removed. |
| `topic-05.js` | 5.1 Work, 5.2 Energy conservation, 5.3 Power | 5.1 Energy conservation, 5.2 Gravitational potential energy and kinetic energy | Regrouped to the official split: 5.1 = old 5.1 (work) + conservation blocks of old 5.2 + old 5.3 (power/efficiency); 5.2 = kinetic-energy and gravitational-potential-energy blocks of old 5.2. One mixed `facts` block was split: its two renewable-energy items were appended to 5.1, its five GPE/KE items stay in 5.2. `t05-3` removed. |
| `topic-06.js` | 6.1, 6.2, 6.3 | 6.1, 6.2 | 6.3 "Elastic potential energy" merged into 6.2 "Elastic and plastic behaviour"; `t06-3` removed. |
| `topic-12.js` | 12.1, 12.2, 12.3 | 12.1, 12.2 | 12.3 "Centripetal force" merged into 12.2 "Centripetal acceleration"; `t12-3` removed. |
| `topic-21.js` | 21.1, 21.2, 21.3 | 21.1, 21.2 | 21.3 "Smoothing" merged into 21.2, whose official title is "Rectification and smoothing"; `t21-3` removed. |
| `topic-23.js` | 23.1, 23.2, 23.3 | 23.1, 23.2 | 23.3 "Nuclear fission and fusion" merged into 23.1 "Mass defect and nuclear binding energy", the official subsection that uses binding energy per nucleon to explain fission and fusion; `t23-3` removed. |

### Files not changed by this task

`topic-04`, `topic-07` – `topic-11`, `topic-13` – `topic-15`, `topic-20`, `topic-22`, `topic-24`, `topic-25` and `appendix-practical.js` already carried official 2025–2027 numbers and were left untouched.

`topic-16` – `topic-19` were rewritten by their owner `content-al-1b` between 10:32 and 10:40, intentionally and with Lead approval, to the official 2025–2027 structure (16.1–16.2, 17.1–17.3, 18.1–18.5, 19.1–19.3). The former heat-engine and second-law material in `topic-16` was removed because it is outside the 9702 syllabus (it belongs to AQA 7408), and must not be restored. The block-count changes against the 10:24 scan (topic 16 28→26, 17 34→28, 18 33→35, 19 29→25) are accepted as an owner rewrite; this task did not modify these files and no pre-rewrite comparison is required. Resolved: not a defect.

### Verification run

- `node` dynamic loading of all 26 topic files at migration time: 26/26 parsed with no syntax error.
- `assertTopic()` from `assets/js/data/schema.js`: 26/26 valid; block types are only `p`, `def`, `formula`, `facts`, `table`.
- `summary` length: every file has 5–8 items (contract allows 3–8).
- Content preservation: a per-file token multiset was captured before editing (JSON of every non-`facts` block plus every `facts` item) and compared after editing: identical for all 26 files. For `topic-05.js` the split `facts` block contributes its items as separate tokens, so all seven items are accounted for exactly once. (For topic 16–19 the captured baseline is already the owner-rewritten version; per the adjudication above, no comparison against the pre-rewrite text is expected.)
- Forbidden invented numbers: search for `"1.5"`, `"2.2"`, `"2.3"`, `"3.4"`, `"5.3"`, `"6.3"`, `"12.3"`, `"16.3"`, `"16.4"`, `"17.4"`, `"19.4"`, `"21.3"`, `"23.3"` in the topic data: 0 matches.
- Character hygiene: every file in `assets/js/data/topics/` is ASCII-only (no Chinese text, no emoji).
- Stale anchor references: search for removed ids (`t01-5`, `t02-2`, `t02-3`, `t03-4`, `t05-3`, `t06-3`, `t12-3`, `t21-3`, `t23-3`) across the repository: 0 matches.

### Remaining issues (outside the numbering change)

- Official title wording is not yet used in several retained subtopics: 15.1 "The mole and Avogadro constant" (official "The mole"), 18.1 "Electric field strength" (official "Electric fields and field lines"), 18.2 "Uniform electric field" (official "Uniform electric fields"), 18.3 "Coulomb's law" (official "Electric force between point charges"), 19.1 "Capacitance" (official "Capacitors and capacitance"), 19.3 "Discharge of a capacitor" (official "Discharging a capacitor"), 22.4 "Energy levels and line spectra" (official "Energy levels in atoms and line spectra"). Planned for T12b as title-string-only fixes: `title` changed to the official wording, with `number`, `id` and `blocks` untouched.
- `topic-16` – `topic-19`: resolved as an intentional owner rewrite (see above). Out-of-syllabus heat-engine/second-law material was removed with Lead approval; do not restore 16.3 / 16.4 / 19.4 or re-add that text. In T12b only schema, numbering, English-only and prohibited-content checks apply to these four files, not a comparison against their old text.
