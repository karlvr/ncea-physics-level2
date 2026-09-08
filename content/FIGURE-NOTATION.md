# Figure notation

How worked figures are described inside the lesson scripts.

The prose is speakable — no symbols, everything written as it would be said aloud. Figures carry the notation. The two are complementary: the sentence tells him what is happening, the figure shows him what it looks like written down.

Figures live in fenced blocks inside the script, beside the passage they belong to. Strip every ` ```figure ` block and the prose still reads as a continuous script.

A figure illustrates something being explained. Working that answers a question the reader has been asked to attempt belongs in a practice set instead — see [PRACTICE-NOTATION.md](PRACTICE-NOTATION.md) — which withholds it until it is wanted.

---

## The block

````markdown
```figure
caption: Splitting the middle term
steps:
  - math: 2x^2 + 7x + 3
    note: Multiply the coefficient of $x^2$ by the constant. Two times three is six.
  - math: 2x^2 + \ca{6x} + \cb{x} + 3
    note: Six and one multiply to six and add to seven, so split the middle term.
  - math: 2x(\ca{x+3}) + 1(\ca{x+3})
    note: Factorise the first pair and the last pair separately.
  - math: (x+3)(2x+1)
    note: The common bracket comes out.
```
````

| Field | Meaning |
|---|---|
| `caption` | Short label for the figure. |
| `steps` | Ordered list. Each step is a **state**, not a transition. |
| `math` | The expression as it stands at this step. Raw LaTeX — no `$` delimiters, the whole field is maths. |
| `note` | One line explaining this step. Prose, with inline maths in `$…$`. |
| `id` | Optional, for referring to a figure by name. |

The block is YAML, so quote any value containing a colon, and quote any value
YAML would otherwise read as something other than text — `math: "-1"` needs its
quotes, or it arrives as the number minus one. `npm run check` catches both.

---

## Steps are states, not instructions

Each step says what is on the page at that moment. It does not say what to do to get there — the `note` covers that.

This is the difference between `split $7x$ into $6x + x$` and `2x^2 + 6x + x + 3`. The first is an instruction to a person; the second is something the page can draw.

A figure with one step renders static. A figure with several renders with previous and next buttons. There is no separate choice to make — the number of steps decides it.

## Why stepped is the default

A stepper is a free self-test. He sees the starting expression and can try to produce the next line himself before revealing it. Attempting to recall something before being shown it is the best-evidenced study technique there is, and a figure that displays all four lines at once throws that away.

The information is identical either way. The stepper just withholds it long enough to be useful. There is a *show all steps* control for when he is revising rather than learning, and printing always expands every step.

So: write the steps as though he is going to try to guess each one. Do not put the answer to step three in the note on step two.

---

## The givens step

Where the situation states a value in a non-SI unit, the first step is a **givens step**: every quantity the situation supplies, named by its symbol, with its value in the unit the relationships need. The conversion is written as an equality, so the old unit and the new one appear together.

```
- math: V = 9.0\ \text{V} \qquad d = 3.0\ \text{cm} = 0.030\ \text{m}
  note: The separation is given in centimetres. The relationship works in metres.
```

The step does two things the examiner marks. It maps the words of the situation onto the symbols of the relationship, and it converts the prefix. The 2025 report says candidates achieved higher grades when they *"knew what quantity each symbol in a formula stood for and its associated unit"*, and that *"Familiarity with the standard prefixes c, m, and k is essential."* Candidates awarded Excellence in 91170 *"changed mm and minutes into m and s before calculating."*

The note names the unit that was given and the unit the relationship needs. It does not tell the reader to convert. The step already shows the conversion, and a step is a state.

Three quantities of ordinary length overrun the column, and display maths breaks wherever it runs out of room — which lands mid-assignment, after an `=`. So a givens step of three or more quantities sets its own lines with `gathered`, and puts the conversion on a line of its own:

```
- math: '\begin{gathered} F = 6.00 \times 10^{-4}\ \text{N} \qquad q = 3.00 \times 10^{-10}\ \text{C} \\[4pt] d = 2.00\ \text{mm} = 2.00 \times 10^{-3}\ \text{m} \end{gathered}'
  note: The separation is given in millimetres. The relationships work in metres.
```

The single quotes are YAML, which reads `\\[4pt]` literally inside them.

Two limits hold the rule in place:

- **No conversion, no givens step.** Where every value is already in SI, the first step is the relationship. A givens step there only restates the question.
- **A topic that works in one non-SI unit throughout keeps it.** The lens and mirror equations take every distance in centimetres, and converting would be wrong.

---

## The tidy into standard form

Where a substitution multiplies or divides powers of ten, the product it gives often falls outside standard form — a mantissa of 20, or of 1200. The raw product is a state, so it earns a step of its own, and the tidy into standard form takes the step after it:

```
- math: F = Eq = 2.5 \times 10^4 \times 8.0 \times 10^{-7}
- math: F = 20 \times 10^{-3}
- math: F = 2.0 \times 10^{-2}\ \text{N}
```

The exposed step is where the reader combines the two powers of ten. The step after it is where the mantissa drops below ten and the exponent rises to match. Collapsing the two hides both moves behind one answer.

The unit arrives with the tidied value, not with the raw product.

Three limits hold the rule in place:

- **No tidy, no extra step.** Where the substitution already lands in standard form — `2.45 \times 10^4 \times 4.0 \times 10^{-18}` gives `9.8 \times 10^{-14}` — the answer follows the substitution directly.
- **One extra step, not two.** The regrouping of mantissas and powers stays inside the substitution step. Only the raw product is exposed.
- **No note on either step.** A note there would restate the maths above it.

---

## Colour instead of arrows

To show where a term came from, colour it and colour its source to match. Four macros are available inside `math` and inside `$…$` in a `note`:

| Macro | Use |
|---|---|
| `\ca{…}` | First highlight |
| `\cb{…}` | Second highlight |
| `\cc{…}` | Third highlight |
| `\cd{…}` | Fourth highlight |

```
math: (\ca{x}+\cb{2})(\cc{x}+\cd{5})
math: \ca{x}\cdot\cc{x} + \ca{x}\cdot\cd{5} + \cb{2}\cdot\cc{x} + \cb{2}\cdot\cd{5}
```

The colours carry no fixed meaning — they mean "this came from that", and only within a single figure. They are defined in CSS rather than baked into the LaTeX, so they adapt to light and dark themes.

Use them sparingly. A figure where everything is coloured says nothing.

---

## Sketches

A step may carry a `graph` instead of — or as well as — its `math`. It draws as
a sketch in the examination's sense: shape, intercepts and turning points,
with numbers on the axes only where a value is worth reading.

````markdown
```figure
caption: A curve and its tangent
steps:
  - graph:
      domain: [-1, 4]
      curves:
        - poly: [1, -4, 3]
          label: f
        - poly: [2, -6]
          color: a
          label: tangent
          dashed: true
      points:
        - at: [3, 0]
          color: a
          guides: true
      xticks: [3]
    note: The tangent touches the curve where $x = 3$.
```
````

| Field | Meaning |
|---|---|
| `domain` | The x-interval the sketch covers, as `[low, high]`. Required. |
| `range` | The y-interval shown. Derived from the curves and segments when omitted. |
| `curves` | Each has `poly`, the polynomial's coefficients highest power first — `[1, 0, -3]` is $x^2-3$ — and optionally `color` (`a`–`d`, the highlight palette), `label`, `labelAt` (the x to set the label at), `dashed`, and its own `domain`. |
| `segments` | Straight lines between stated points. Each has `from: [x, y]` and `to: [x, y]`, and optionally `arrow` (an arrowhead at the `to` end — a ray or a vector), `label`, `color` and `dashed`. This is how anything a polynomial cannot draw is drawn: verticals, rays of light, force and velocity vectors. |
| `points` | Each has `at: [x, y]`, and optionally `label`, `color`, and `guides`, which draws dashed lines from the point to each axis. |
| `xticks`, `yticks` | Values marked on an axis. An unmarked axis carries only its arrowhead. |
| `xlabel`, `ylabel` | Axis labels, where the context names them something other than `x` and `y`. |

Labels are plain text, not notation — write `f ′(x)` with the prime character,
not `$f'(x)$`. A sketch is qualitative: pick a domain that shows the shape, mark
the values the point of the figure depends on, and leave the rest of the axes
bare.

The figure shows the mathematics; the prose explains it. They should not duplicate each other. If a note simply restates the sentence beneath it, delete the note.

Prefer one expression changing over several expressions side by side. The exception is a deliberate comparison, where two things have to be visible at once for the point to land — use a LaTeX `array` for that.

Keep steps to the size of one line of working. A step that does three things at once is the step he will not be able to predict, and predicting is the point.
