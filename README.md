# AlgoForge

[Open the practice studio](https://amangit1314.github.io/algoforge/) · [First exercise](https://amangit1314.github.io/algoforge/problems/reverse-an-array/) · [Report a problem](https://github.com/amangit1314/algoforge/issues)

A Java practice workspace by Aman Soni. Choose a problem, write your own attempt, then compare approaches.

- **Sheet** includes 448 indexed entries across 15 topics from the [Love Babbar sheet index maintained by AsishRaju](https://github.com/AsishRaju/450-DSA/blob/master/450DSA.json). The familiar “450” is the sheet name.
- **Checked** has seven exercises with starter methods, examples, hints and executable output checks. Sample checks cannot prove correctness or complexity.
- **Self-review** offers an editable Main class, local console, external prompts and candidate references from the original Java collection. Reference mappings and algorithms still need review.
- **Review** collects bookmarked questions. Drafts, notes, completion and daily submission streaks are local to this browser. Clearing site data removes them.

Run previews an example. Submit an edited draft to unlock the current reference, even on a compiler error. This is a study aid. Source files remain public. Code runs in a disposable WebAssembly worker with time and output limits. Use a modern browser and run only code you trust. Some JDK APIs and interactive input are unavailable.

## Preview status

[Release notes](https://github.com/amangit1314/algoforge/releases/tag/v3.0.0-alpha.1) · [Content review #11](https://github.com/amangit1314/algoforge/issues/11) · [Profiles and sheets #12](https://github.com/amangit1314/algoforge/issues/12)

All 712 Java files compile together on Java 17. The seven checked exercises include 27 test cases. For the remaining 441 self-review entries, please report broken links and incorrect solutions with the problem number and a reproducible input.

## Develop

Use Node 22, npm and JDK 17. Run these commands from the repository root.

~~~sh
npm ci
npm test
find src/main/java -name '*.java' -print0 | xargs -0 javac --release 17 -encoding UTF-8 -d build
npm run dev
~~~

Open [localhost](http://localhost:3000/algoforge/). Run `npm run build` to generate `site-export/`. GitHub Actions verifies the collection and deploys that folder from master.

## Contribute

Keep problem IDs stable. Edit the sheet in `content/babbar.json`, Java references in `src/main/java/` and checked exercises in `src/app/drills.js`. The importer in `scripts/catalog.py` uses filename heuristics. Review its diff before replacing curated mappings. Include a failing example, boundary cases, expected output and complexity when submitting a correction.

The app uses the theme configuration from [Aman Starter Kit](docs/starter-license.md). The [TeaVM Java compiler](https://github.com/konsoletyper/teavm-javac) is packaged by @browserrun/java with [runtime notices](https://amangit1314.github.io/algoforge/runtime/NOTICE.md). LICENSE.txt applies to the retired HTML5 UP template only.
