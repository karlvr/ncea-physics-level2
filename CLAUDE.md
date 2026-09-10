# Working on this repository

Study material for one Year 12 (NCEA Level 2) student in New Zealand, covering
the three externally examined physics standards: Mechanics (AS91171), Waves
(AS91170) and Electricity and Electromagnetism (AS91173). The output is a
static site of lesson pages: written explanation with worked figures alongside.

```
content/          the lessons — Markdown, the source of truth
docs/             NZQA PDFs: standards, past papers, marking schedules
app/              the site that renders content/ — React, TypeScript, Vite
BRIEF.md          the subject-matter brief and syllabus plan
```

**Node comes from mise.** Prefix commands: `mise exec -- pnpm dev`. There is
no other Node on the machine.

This repository follows the approach of its sibling,
`../ncea-maths-level2`, and the two should feel like one product. A rule
learned in one belongs in both.

---

## Editing the content

Lessons are Markdown in `content/<subject>/`. One file is one topic, which is
one page.

**To add a lesson:** write the file, then add its path to the right module in
[`app/src/syllabus.ts`](app/src/syllabus.ts). Nothing else. Titles come from the
Markdown `#` heading, so never restate a title in the syllabus.

A lesson file is prose with fenced ` ```figure ` and ` ```practice ` blocks
interleaved. Remove every block and the prose must still read as continuous
writing — the formats are deliberately separable.

Lessons are long, and stay on one page. The sidebar lists the open lesson's
`##` headings and marks the one in view, and a strip at the top of the page
names the section and subsection being read once their headings have scrolled
away — so length is a navigation problem rather than a reason to split a topic
across pages.

### How the prose is written

The register is **direct instruction**, not conversation. These rules come from
Karl's own edits, and he gives feedback by editing rather than describing — so
when a script comes back changed, read the changes as rules and apply them
everywhere, not just where he touched.

**The prose is Simplified Technical English**, in the STE-flavoured mode of
the `asd-ste100` skill. One idea per sentence, and about 25 words at most.
Active voice, with the subject, verb and article explicit. No semicolons, and
no clause joined to the next with an em-dash. A step the student takes is an
instruction: "First find the total momentum", not "the total momentum has to
be found before". Keep every hedge: "may have failed" must not become
"failed". Maths, identifiers and quoted text stay as they are.

1. **Name the noun; do not point at it.** "the original expression", not "the
   original". "If the answers differ", not "if they differ".
2. **Spell out the action.** "then calculate and compare", not "and compare".
3. **Plain word over technical word** where the technical word earns nothing.
   Where the technical word is the one the examiner marks — *displacement*
   against *distance*, *induced voltage* against *electricity made* — the
   technical word is the teaching, and stays.
4. **Do not answer objections nobody raised.** Emphasis that teaches stays;
   emphasis that merely insists goes.
5. **No metaphors or asides that wink at the reader.** They read as casual and
   have been cut before.
6. **Do not announce what is coming; write it.** Cut the announcement and keep
   what it was announcing. The sidebar already lists the headings, so a
   paragraph that lists them again earns nothing.
7. **Do not direct the reader's attention.** Where such a sentence carries a
   claim, keep the claim and drop the instruction wrapped around it.
8. **Fewer words, plainer verbs.** A figurative verb gives way to the plain
   one. Vocabulary a lesson uses consistently as a teaching device is
   established terminology, not a flourish, and stays.
9. **A symbol does not speak.** A sign, a quantity or a relationship "tells
   you" or "shows"; it does not "say", "decide", "name" or "fix". "The sign of the
   acceleration tells you whether it acts with the motion." Where the
   sentence is about dependence, say so: "The size of the image depends on
   the position of the object." A report, a law, an answer or the resource
   sheet still "says", because it is a text. The voice is "you", never "we".
10. **A bare "sign" may be ambiguous.** If it reads as a notice or a signal as easily as plus or minus, we should be specific. Where a lesson uses sign as a physics word in an ambiguous way,
   write it as "the sign, positive or negative", or define it:
   "The sign of a quantity is whether it is positive or negative." "Sign
   convention", "minus sign" and "the sign of the charge" are clear as they
   are.

**Physics in prose is written as notation**, inline: `$F = ma$`, not "force
equals mass times acceleration". It sets in the same serif as the figures, so a
fragment reads the same in a sentence as it does in a step.

Physics adds two conventions of its own:

- **Symbols are notation; quantities are words.** The sentence names the
  quantity, the notation carries the symbol: "the acceleration $a$", "the
  spring constant $k$". Do not write a bare symbol where the reader has not yet
  been told which quantity it stands for.
- **A value carries its unit, in upright type**: `$9.8\ \text{m s}^{-2}$`,
  `$3.0 \times 10^8\ \text{m s}^{-1}$`. The unit belongs inside the notation,
  never trailing outside it as prose. Sig figs follow the data in the question,
  which is the examiner's own rule.

Counting and quantity stay in words: "three forces act", "the two pulses pass
through each other". These are English, not physics. A calculation narrated
beside the figure that shows it stays in words too — reading each substitution
out walks the reader through the figure.

A whole relationship still belongs in a figure rather than in a sentence when
it is being worked with, rather than referred to. Inline notation cannot break
across lines, so a paragraph carrying six fragments sets badly.

**A fraction in prose is `\dfrac`, and a fraction inside an exponent is
`\frac`.** Inline, `\frac` sets a fraction at half the size of the body text —
so `$\dfrac{v^2}{r}$` in a sentence. Both raise the height of the line they sit
on, which is the cost of setting a fraction in running prose at all.

### Teaching a concept

A student who does not understand a practice question comes back to the
section that covers it. That section must teach the concept on its own, in
simple and clear language, to a reader who has not read the earlier lessons
today. The prose says what a thing **is**, and what causes it or what it
does, before it says how to use it in a question.

A rewritten section has this shape:

1. **What it is.** The first sentence or two define the concept in its own
   terms. Every bold term is defined this way. "Field strength $E$ measures
   how hard the field pushes on a charge. It is the force on each coulomb of
   charge." Not "Field strength is a single number."
2. **What causes it, or what it does.** The physical picture, in plain words.
3. **The relationship,** with each symbol named as a quantity.
4. **How it is used.** The steps a student follows in a question. "First find
   the field strength from the voltage and the separation. Then find the
   force from the field strength."

Habits that break this, all cut from the lessons once and not to return:

- **Describing a concept by its role in the argument** rather than by what it
  is. "The force on any charge comes from it" is a role. Say the thing.
- **Vague words in a definition.** "Two points doing the same thing at the
  same time" is not a definition of wavelength. "Two neighbouring points at
  the same stage of the cycle, crest to crest" is.
- **A condition written as an instruction.** "Measure velocity in the
  direction of travel. Then a positive acceleration speeds it up." Write the
  condition: "If velocity is measured in the direction of travel, a positive
  acceleration speeds the object up."
- **Lesson codes as characters.** "The moving charge C2 describes", "B2's
  equilibrium". Name the relationship or the idea itself: "the force on a
  moving charge, $F = Bqv$". A code may appear only in a placing sentence at
  the top of a lesson or in the summary's hand-off, where it points the
  reader to another page.
- **A derivation compressed into one sentence.** Three short sentences, one
  step each, or a figure.
- **An opener that explains before it places.** The opening paragraphs place
  the topic and say what the lesson finds. They do not explain the physics in
  the abstract before the sections define it.
- **A closer in the author's shorthand.** "Gradient and area turn a sketch
  into numbers." A closer states what the section decides in words a student
  could repeat, and often the best closer is the steps the student will
  follow.

### Placing content

Explain how a thing fits in before explaining the thing. Each lesson should
place itself against what came before and hand off to what comes after.
Placing is not explaining: the opener says where the topic sits, and the
sections teach it.

The same applies within a lesson: **close a section on what it decides, not on
its last mechanical detail.** A section that defines something has to say
somewhere what the definition is for — which question it answers, which step
it makes possible, what it rules out — and that belongs last, in plain words
a student could repeat.

Subject-level framing belongs in that subject's introduction, not in its first
topic.

Where the NZQA documents say something concrete and checkable — what is on the
resource sheet, what the examiner's report says candidates got wrong — use it.
Read the PDFs in `docs/` rather than working from memory.

**Explanation questions are marked on cause and effect.** The physics
examiner's reports repeat one complaint across standards and years: candidates
describe what happens without saying why, or name a relationship without
applying it to the situation. The lessons must model the answer shape the
schedules reward — name the principle, apply it to this situation, state the
consequence — and the practice working must show it.

### The examiner's report sweep

Once a module's lessons are drafted, sweep the examiner's reports for that
standard — every year available — and account for each error they name. This
is a pass of its own, run after the lessons exist, not something to attempt
while drafting them.

One report PDF covers all three physics standards sat in that year's session:
the local copies in each subject's folder are the same file. A finding must be
read from the section for the right standard, and the general commentary at
the front covers all of them.

Work through every named item and decide, in writing, which of three it is:

1. **Already covered.** Point at the line that covers it. If it is covered only
   implicitly, that counts as not covered.
2. **A gap in a lesson that exists.** Fix it. A named error earns prose that
   names it and a practice question that would catch it — usually both.
3. **Belongs to a lesson not yet written.** Say so and leave it.

Two rules on how the reports get cited in the content:

- **Cite the year and quote the finding, or do not cite at all.**
- **Attribute to the right standard.**

The marking schedules (`*-ass-*.pdf`) show what the marker accepts and carry
the grade table. The specification (`*-spc-*.pdf`) says what candidates may be
required to do — for 2026 it names comparing electromagnetic and mechanical
waves, diffraction around obstacles, motors and generators as context only,
and weight force in electricity questions.

---

## Working starts from the resource sheet

`docs/l2-physr-2025.pdf` is the one sheet the candidate carries into all three
papers. A working that opens on something the sheet does not print asks the
student to remember what the sheet would have given them.

**A step that states a relationship alone, before any numbers, states it as
the sheet prints it.** Where the answer needs a different subject, the
rearrangement follows on the same step, after `\quad\Rightarrow\quad`:

```figure
steps:
  - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R}
  - math: I = \dfrac{24}{8.0} = 3.0\ \text{A}
```

Never `I = \dfrac{V}{R}` on its own, and never `\Delta E_p = Fd` where the
sheet says `W = Fd`. Use `\quad\Rightarrow\quad`, not `\qquad`, so the step
still fits a narrow column.

A step that names a relationship and substitutes into it on one line may keep
the sheet's own form, `R_T = R_1 + R_2 = 15 + 25 = 40\ \Omega`, or an obvious
one-symbol rearrangement of it, `I = \dfrac{V}{R} = \dfrac{24}{8.0}`. The
numbers are the evidence there, and an arrow would only lengthen the line. A
form the sheet does not carry at all still opens with its arrow, even when it
substitutes: `\Delta E_p = qV` is not on the sheet, and `V = \dfrac{\Delta
E}{q}` is.

Two kinds of relationship may open a working without appearing on the sheet:

1. **A form the marking schedules write themselves.** The schedules use
   `F_w = mg` and `P = I^2R` bare, so those are the marker's own notation
   rather than a shortcut. Read the schedule before claiming this.
2. **A result the lesson derives in a figure of its own,** out of relationships
   that are on the sheet — `Eq = mg` in electricity A1, `r = \dfrac{mv}{Bq}`
   in C2. Derive it once, then use it.

Where the sheet carries nothing at all — the principle of moments, conservation
of momentum, a mirror's `f = \dfrac{R}{2}` — the lesson's own definition is the
starting point instead. State it plainly where the lesson introduces it, so the
student knows it has to be remembered.

Everything else is a rearrangement, and shows its arrow.

---

## Figures

Full notation: [`content/FIGURE-NOTATION.md`](content/FIGURE-NOTATION.md). In
short:

```figure
caption: Finding the acceleration
steps:
  - math: "v_f = v_i + at"
    note: The equation that omits distance, which the question never mentions.
  - math: "8.0 = 2.0 + a \\times 3.0"
    note: Substitute before rearranging, so the numbers carry their meaning.
  - math: "a = 2.0\\ \\text{m s}^{-2}"
```

- **Steps are states, not instructions.** `math` is what is on the page at that
  moment. The `note` explains it.
- One step renders static; several render as a stepper. The step count decides
  it — there is no flag.
- **Write steps as though the reader will try to guess each one.** Do not put
  step three's answer in step two's note.
- **Colour, never arrows.** `\ca` `\cb` `\cc` `\cd` mean "this came from that",
  within one figure only. Use them sparingly.
- The block is YAML: quote anything with a colon, and anything YAML would read
  as a number (`math: "-1"`).
- A step may carry a `graph` instead of its `math` — polynomial curves only,
  which covers motion graphs and force–extension graphs. Use `xlabel` and
  `ylabel` to name the axes for the quantities drawn.
- A note that restates the maths above it, or that describes something
  incidental to the particular example, should be deleted or generalised.
- **A situation that states a value in a non-SI unit opens with a givens
  step**: every quantity the situation supplies, named by its symbol, with the
  conversion written as an equality — `d = 2.00\ \text{mm} = 2.00 \times
  10^{-3}\ \text{m}`. The step maps the words onto the symbols and converts
  the prefix, which is what the reports say candidates lose marks for. Where
  every value is already in SI, the first step is the relationship instead. A
  topic that works in one non-SI unit throughout — the lens and mirror
  equations, in centimetres — keeps it. Three or more quantities overrun the
  column, so they set their own lines with `gathered`. A practice answer
  follows the same rule.
- **A product that falls outside standard form gets a step of its own, before
  the tidy.** `F = 2.5 \times 10^4 \times 8.0 \times 10^{-7}` gives
  `F = 20 \times 10^{-3}`, and `F = 2.0 \times 10^{-2}\ \text{N}` follows on
  the next step. The first exposes the combined powers of ten, the second drops
  the mantissa below ten. Where the substitution already lands in standard form,
  the answer follows it directly. One extra step, and no note on either.

---

## Practice

Full notation: [`content/PRACTICE-NOTATION.md`](content/PRACTICE-NOTATION.md).
In short:

```practice
caption: choosing the equation
questions:
  - ask: A car accelerates from rest at $3.0\ \text{m s}^{-2}$ for $4.0\ \text{s}$. Calculate the distance travelled.
    grade: achieved
    working:
      - math: "d = v_i t + \\tfrac{1}{2} a t^2"
        note: The equation that omits final velocity, which the question neither gives nor asks for.
      - math: "d = 0 + \\tfrac{1}{2} \\times 3.0 \\times 4.0^2 = 24\\ \\text{m}"
```

- **A short set follows each technique**, drilling that technique alone; **a
  mixed set** sits under a `## Practice` heading before the summary.
- `ask` carries the question. Physics questions are situations, so the `ask` is
  usually a sentence or two of context; `math` carries an expression only where
  there is one to show.
- `grade` is required and is one of `achieved`, `merit`, `excellence` — the
  band the marking schedule would award, not a measure of length.
- An explanation question's `working` is still steps: each step a statement of
  the answer's argument — principle, application, consequence — not a
  paragraph.
- **A step that is a sentence goes in `note:` with no `math`.** A `math` field
  is notation and cannot wrap; a sentence forced into `\textsf` overflows a
  narrow screen. `\textsf` belongs only inside comparison arrays.
- **Past papers are the calibration, not the supply.** Adapt anything lifted
  from one, record the year in `from`, and never set a question that needs a
  topic the lesson has not reached.

### Deriving questions from the papers

The papers are `docs/<subject>/*-exm-*.pdf`, with a marking schedule beside
each. Unlike the maths session, each physics standard is its own paper, so a
paper's parts all belong to the one standard. Extract one to text before
reading it:

```sh
pdftotext -layout docs/mechanics/91171-exm-2025.pdf -
```

Then, per topic:

- **Inventory the parts before adapting any of them.** A paper is three
  questions of several parts each. Write down what each part tests and which
  lesson it belongs to. Most parts sit at Merit or Excellence and deliberately
  combine topics.
- **Expect a low yield**, and write the rest of the set to match the papers'
  difficulty and wording.
- **Reject a part that needs a topic the lesson has not reached.**
- **Read the band off the marking schedule, never off intuition.**
- **Adapt by changing the numbers and keeping the structure — then derive the
  whole answer again from scratch.** Changing the numbers usually breaks the
  thing the question was testing: check the adapted numbers still come out
  clean, and still make physical sense — a car that brakes at
  $40\ \text{m s}^{-2}$ fails that test.
- **Record the year in `from`, and only the year.**

To see which parts have been mined already:

```sh
grep -rn 'from:' content/
```

---

**Always run `mise exec -- pnpm check` after touching a figure or a practice
set.** It compiles every expression with the browser's KaTeX settings. It runs
in CI too, but a block that fails there has already wasted a deploy.

---

## The app

See [`app/README.md`](app/README.md). It renders `content/` directly — nothing
is copied or generated into the app.

```sh
cd app
mise exec -- pnpm dev      # http://localhost:5173
mise exec -- pnpm check    # validate every figure and practice set
mise exec -- pnpm build
```

Structure worth knowing before changing it:

- [`src/syllabus.ts`](app/src/syllabus.ts) — the course as data. Declares only
  ordering and grouping; everything else is read from the Markdown.
- [`src/lesson-body.ts`](app/src/lesson-body.ts) — splits a script into prose,
  figures and practice, and reads out its section headings. No format knows
  about the others.
- [`src/components/Working.tsx`](app/src/components/Working.tsx) — the stepper.
  A figure and a practice answer are the same thing behind it.
- [`src/components/Worksheet.tsx`](app/src/components/Worksheet.tsx) — the
  questions of a lesson or a module with the reading taken away, to print and
  work on paper. Nothing is authored for it; it reads the same scripts.
- [`src/components/Maths.tsx`](app/src/components/Maths.tsx) — the single set of
  KaTeX options. Prose, notes and figures all render through it. Change it in
  one place.
- [`src/reading-position.ts`](app/src/reading-position.ts) — which section and
  subsection are being read, answered once from the headings on the page.

Section anchors are derived from the heading wording, in one place
(`sectionId`), and used both to build the sidebar and to stamp `id` on the
rendered `<h2>` and `<h3>`. Headings must therefore be plain text — notation in
one would not survive the round trip.

Anything held at the top of the viewport is sized in CSS by `--toolbar` and
`--trail`; the headings' `scroll-margin-top` clears both.

Routing is by hash and assets are relative, so the site works from any base
path. Deployment to GitHub Pages happens on push to `main`.

### Verifying a change

`pnpm build` passing is not evidence the page looks right. Screenshot it:

```sh
mise exec -- pnpm preview --port 4321
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless \
  --disable-gpu --virtual-time-budget=5000 --window-size=1100,1750 \
  --screenshot=out.png "http://localhost:4321/#/a1-motion-in-a-straight-line"
```

Check dark mode too, with `--force-dark-mode`.

---

## House style for the code

The repository follows the conventions in `~/.claude/CLAUDE.md`; the two that
come up most here:

- Document what a class or module is *for* and when to use it, never who calls
  it. Naming consumers in lower-layer documentation inverts the abstraction.
- Group values that always travel together into one type rather than passing
  them separately.
