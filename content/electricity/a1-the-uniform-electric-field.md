# A1—The uniform electric field

---

Mechanics builds its forces from contact and from weight: a push, a pull, a spring's stretch, $F_w = mg$ pulling everything straight down. Electricity adds a force with nothing touching at all — a charge sitting inside a field feels a push simply because the field is there. The simplest field the standard sets is the one between two parallel charged plates, uniform between them, and this lesson works out what that field is worth and what it does to a charge sitting inside it.

The two relationships come straight off the resource sheet: $E = \dfrac{V}{d}$ for the field itself, $F = Eq$ for the push it gives a charge. The lesson ends by bringing a force back from mechanics to combine with them: a charged drop, held motionless between the plates because the electric force pushing it one way exactly balances its weight pulling the other.

---

## The field between the plates

Connect two flat, parallel plates to a cell or a power supply and one becomes positively charged, the other negatively charged by exactly the same amount. Between them a field appears — a region where any charge placed there feels a force, whether or not a charge actually happens to be there. The field points from the positive plate to the negative plate, and it is uniform: the same size and the same direction at every point between the plates.

```figure
caption: The field between two plates
steps:
  - graph:
      domain: [0, 4]
      range: [0, 3]
      segments:
        - from: [0.3, 2.6]
          to: [3.7, 2.6]
          label: positive plate
        - from: [0.3, 0.4]
          to: [3.7, 0.4]
          label: negative plate
    note: Two parallel plates, connected so that one carries a positive charge and the other an equal negative charge.
  - graph:
      domain: [0, 4]
      range: [0, 3]
      segments:
        - from: [0.3, 2.6]
          to: [3.7, 2.6]
          label: positive plate
        - from: [0.3, 0.4]
          to: [3.7, 0.4]
          label: negative plate
        - from: [1.0, 2.3]
          to: [1.0, 0.7]
          arrow: true
        - from: [2.0, 2.3]
          to: [2.0, 0.7]
          arrow: true
        - from: [3.0, 2.3]
          to: [3.0, 0.7]
          arrow: true
    note: The field between the plates is drawn as evenly spaced parallel lines, pointing from the positive plate to the negative plate.
```

A field line drawn this way carries two pieces of information at once: its direction shows the direction of the force a positive charge would feel there, and the even spacing shows the field is the same strength everywhere between the plates. Only very close to the edges of the plates does the field weaken and curve outward; everywhere well inside them it keeps this same straight, even pattern, and the standard's questions treat it as uniform throughout.

That fixed, unchanging direction is what makes a single number enough to describe the whole field, rather than a different number at every point.

```practice
caption: field direction
questions:
  - ask: Two parallel plates are connected to a cell, with the upper plate positive. State the direction of the electric field between the plates.
    grade: achieved
    working:
      - note: Downward, from the positive upper plate to the negative lower plate.
  - ask: Two parallel plates $4.0\ \text{cm}$ apart are connected to a cell so that the lower plate is positive. Sketch the field lines between the plates.
    grade: achieved
    working:
      - graph:
          domain: [0, 4]
          range: [0, 3]
          segments:
            - from: [0.3, 2.6]
              to: [3.7, 2.6]
              label: negative plate
            - from: [0.3, 0.4]
              to: [3.7, 0.4]
              label: positive plate
            - from: [1.0, 0.7]
              to: [1.0, 2.3]
              arrow: true
            - from: [2.0, 0.7]
              to: [2.0, 2.3]
              arrow: true
            - from: [3.0, 0.7]
              to: [3.0, 2.3]
              arrow: true
        note: Evenly spaced lines, upward this time, from the positive lower plate to the negative upper plate.
```

---

## Field strength

Field strength $E$ says how strong the field is between the plates, and it depends on only two things: the voltage $V$ across them, set by the supply they are connected to, and the distance $d$ separating them.

```figure
caption: Finding the field strength
steps:
  - math: V = 6.0\ \text{V} \qquad d = 2.0\ \text{cm} = 0.020\ \text{m}
    note: Two plates $2.0\ \text{cm}$ apart, connected to a $6.0\ \text{V}$ cell. The separation is given in centimetres, and the relationship works in metres.
  - math: E = \dfrac{V}{d}
  - math: E = \dfrac{6.0\ \text{V}}{0.020\ \text{m}}
  - math: E = 300\ \text{V m}^{-1}
```

Doubling the voltage doubles the field; doubling the separation halves it for the same voltage, because the same potential difference is now spread over twice the distance. Field strength carries the unit $\text{V m}^{-1}$; because $F = Eq$ gives the same quantity as force per charge, $\text{N C}^{-1}$ describes it equally, and either satisfies the examiner.

Field strength is a single number, and the force on any charge placed inside the field is read from it.

```practice
caption: field strength
questions:
  - ask: Two parallel plates $0.10\ \text{m}$ apart are connected to a $20\ \text{V}$ supply. Calculate the electric field strength between them.
    grade: achieved
    working:
      - math: E = \dfrac{V}{d} = \dfrac{20}{0.10}
      - math: E = 200\ \text{V m}^{-1}
  - ask: Two parallel plates $5.0\ \text{cm}$ apart are connected across a $20\ \text{V}$ supply. Calculate the field strength between them.
    grade: achieved
    working:
      - math: V = 20\ \text{V} \qquad d = 5.0\ \text{cm} = 0.050\ \text{m}
        note: The separation is given in centimetres. The relationship works in metres.
      - math: E = \dfrac{V}{d} = \dfrac{20\ \text{V}}{0.050\ \text{m}}
      - math: E = 400\ \text{V m}^{-1}
  - ask: A field strength of $500\ \text{V m}^{-1}$ exists between two plates connected to a $15\ \text{V}$ supply. Calculate the separation of the plates.
    grade: merit
    working:
      - math: E = \dfrac{V}{d} \quad\Rightarrow\quad d = \dfrac{V}{E}
        note: Field strength rearranged for the separation, not the voltage.
      - math: d = \dfrac{15}{500}
      - math: d = 0.030\ \text{m}
```

---

## Force on a charge

A charge $q$ placed anywhere inside the field feels a force $F = Eq$ — the same relationship for every charge, because the field itself is uniform. A larger charge feels a proportionally larger force, and a charge placed nearer one plate than the other feels exactly the same force as one placed in the middle, because the field does not change across the gap.

```figure
caption: Finding the force on a charge
steps:
  - math: F = Eq
    note: The same field as before, now with a charge of $4.0 \times 10^{-6}\ \text{C}$ placed inside it.
  - math: F = 300 \times 4.0 \times 10^{-6}
  - math: F = 1200 \times 10^{-6}
  - math: F = 1.2 \times 10^{-3}\ \text{N}
```

The direction depends on the sign of the charge, not on the field alone. A positive charge feels a force in the same direction as the field — from the positive plate towards the negative one. A negative charge feels the reverse: a force back towards the positive plate, against the field's own direction. An object with no charge feels no force at all, however strong the field: $F = Eq$ with $q = 0$ is zero. The 2025 report's Not Achieved list includes candidates who *stated that an object with no charge experienced an electrostatic force when in a uniform electric field*.

Field strength and force on a charge answer two separate questions — what the field is, and what it does to something placed inside it — and a problem that gives only a voltage and a charge is really asking both in sequence.

```practice
caption: force on a charge
questions:
  - ask: A charge of $8.0 \times 10^{-7}\ \text{C}$ sits in a field of strength $2.5 \times 10^4\ \text{V m}^{-1}$. Calculate the force on the charge.
    grade: achieved
    working:
      - math: F = Eq = 2.5 \times 10^4 \times 8.0 \times 10^{-7}
      - math: F = 20 \times 10^{-3}
      - math: F = 2.0 \times 10^{-2}\ \text{N}
  - ask: A field points from left to right. State the direction of the force on a negative charge placed inside it.
    grade: achieved
    working:
      - note: From right to left, opposite the field, because the charge is negative.
  - ask: A speck of dust carrying no charge drifts between the plates. State the electric force on it, and explain.
    grade: achieved
    working:
      - note: Zero — $F = Eq$, and with $q = 0$ the field has nothing to push on, however strong it is.
  - ask: Two plates $0.40\ \text{m}$ apart are connected to a $120\ \text{V}$ supply. Calculate the force on a charge of $5.0 \times 10^{-9}\ \text{C}$ placed between them.
    grade: merit
    working:
      - math: E = \dfrac{V}{d} = \dfrac{120}{0.40}
        note: Field strength first — the force depends on the field, not directly on the voltage.
      - math: E = 300\ \text{V m}^{-1}
      - math: F = Eq = 300 \times 5.0 \times 10^{-9}
      - math: F = 1500 \times 10^{-9}
      - math: F = 1.5 \times 10^{-6}\ \text{N}
```

---

## Balancing the electric force and weight

A charge inside the field also has weight, $F_w = mg$, acting straight down regardless of the field. Ordinarily the two forces add to whatever else is acting on the charge, but for the right combination of voltage, charge and mass, the electric force can be made to exactly cancel the weight, and the charge hangs motionless in the field. This is the shape behind Millikan's oil-drop experiment, which used exactly this balance to measure the charge on a single electron.

```figure
caption: The two forces on a stationary drop
steps:
  - graph:
      domain: [0, 4]
      range: [0, 4]
      points:
        - at: [2, 2]
          label: drop
      segments:
        - from: [2, 2]
          to: [2, 0.8]
          arrow: true
          label: weight
        - from: [2, 2]
          to: [2, 3.2]
          arrow: true
          color: a
          label: electric force
    note: Stationary, so the two forces are equal in size and opposite in direction.
```

Millikan's drops picked up a negative charge from friction as they were sprayed into the space between the plates. For the electric force on a negative charge to point upward, against its weight, the field itself has to point downward — the arrangement drawn earlier, with the upper plate positive.

A drop that stays motionless has a net force of zero, which is mechanics' own condition for equilibrium. Only two forces act on the drop, so the two are equal in size and opposite in direction: the electric force $Eq$ upward against the weight $mg$ downward.

$Eq = mg$ appears on no resource sheet. It exists only where this lesson's electric force meets mechanics' weight, and the sheet carries neither $F_w = mg$ nor the value of $g$ — the question supplies $g = 9.8\ \text{m s}^{-2}$ instead. Because the electric force also depends on the voltage through $E = \dfrac{V}{d}$, all three relationships this lesson has built combine into one equation.

```figure
caption: Finding the voltage that holds a drop stationary
steps:
  - math: '\begin{gathered} m = 5.0 \times 10^{-15}\ \text{kg} \qquad q = 7.0 \times 10^{-19}\ \text{C} \\[4pt] d = 2.0\ \text{mm} = 2.0 \times 10^{-3}\ \text{m} \end{gathered}'
    note: An oil drop held stationary between plates $2.0\ \text{mm}$ apart. The separation is given in millimetres, and the relationships work in metres.
  - math: F_{net} = 0
    note: The drop is stationary, so the forces on it sum to zero.
  - math: Eq = mg
    note: Only two forces act, so the two are equal in size and opposite in direction.
  - math: \dfrac{V}{d}q = mg
    note: Field strength is voltage over separation, so the voltage carries the size of the electric force.
  - math: V = \dfrac{mgd}{q}
    note: Rearranged for the voltage, the quantity the plates' supply actually sets.
  - math: V = \dfrac{5.0 \times 10^{-15}\ \text{kg} \times 9.8\ \text{m s}^{-2} \times 2.0 \times 10^{-3}\ \text{m}}{7.0 \times 10^{-19}\ \text{C}}
  - math: V = 14 \times 10^{1}
  - math: V = 1.4 \times 10^{2}\ \text{V}
```

Whichever quantity a question asks for — the voltage needed, the charge on the drop, its mass — the method is the same: state the balance, substitute the field strength, and solve for the one unknown. The balance answers what keeps the drop still, not what happens once it starts to move.

```practice
caption: balancing the forces
questions:
  - ask: A charged drop of mass $1.0 \times 10^{-14}\ \text{kg}$ carries a charge of magnitude $4.0 \times 10^{-18}\ \text{C}$ and sits in a field of strength $2.45 \times 10^4\ \text{V m}^{-1}$. Show that the electric force on the drop balances its weight.
    grade: achieved
    working:
      - math: F = Eq = 2.45 \times 10^4 \times 4.0 \times 10^{-18}
      - math: F = 9.8 \times 10^{-14}\ \text{N}
      - math: F_w = mg = 1.0 \times 10^{-14} \times 9.8 = 9.8 \times 10^{-14}\ \text{N}
        note: The two forces come out equal, so the drop stays still.
  - ask: A charged drop is held stationary between two horizontal plates. Explain why the size of the electric force on the drop must equal the size of its weight.
    grade: merit
    working:
      - note: The drop is stationary, so its velocity does not change and the net force on it is zero.
      - note: Only two forces act on the drop — the electric force from the field, and its weight.
      - note: Two forces sum to zero only when they are equal in size and opposite in direction, so the electric force equals the weight.
  - ask: A charged drop of mass $8.0 \times 10^{-15}\ \text{kg}$ carries a charge of magnitude $1.4 \times 10^{-18}\ \text{C}$ and is held stationary between two plates $5.0\ \text{mm}$ apart. Calculate the voltage across the plates.
    grade: merit
    working:
      - math: '\begin{gathered} m = 8.0 \times 10^{-15}\ \text{kg} \qquad q = 1.4 \times 10^{-18}\ \text{C} \\[4pt] d = 5.0\ \text{mm} = 5.0 \times 10^{-3}\ \text{m} \end{gathered}'
        note: The separation is given in millimetres. The relationships work in metres.
      - math: F_w = mg = 8.0 \times 10^{-15} \times 9.8 = 78.4 \times 10^{-15}
        note: The weight the electric force has to match.
      - math: F_w = 7.84 \times 10^{-14}\ \text{N}
      - math: F = Eq \quad\Rightarrow\quad E = \dfrac{F_w}{q}
        note: The balance makes the electric force equal the weight, so the weight gives the field strength.
      - math: E = \dfrac{7.84 \times 10^{-14}}{1.4 \times 10^{-18}}
      - math: E = 5.6 \times 10^4\ \text{V m}^{-1}
      - math: E = \dfrac{V}{d} \quad\Rightarrow\quad V = Ed
      - math: V = 5.6 \times 10^4 \times 5.0 \times 10^{-3}
      - math: V = 28 \times 10^{1}
      - math: V = 2.8 \times 10^{2}\ \text{V}
```

---

## Practice

```practice
questions:
  - ask: Two parallel plates $0.25\ \text{m}$ apart are connected to a $50\ \text{V}$ supply. Calculate the electric field strength between them.
    grade: achieved
    working:
      - math: E = \dfrac{V}{d} = \dfrac{50}{0.25}
      - math: E = 200\ \text{V m}^{-1}
  - ask: A charge of $-3.2 \times 10^{-19}\ \text{C}$ sits in a field of strength $2.0 \times 10^5\ \text{V m}^{-1}$, pointing from left to right. Calculate the size of the force on the charge, and state its direction.
    grade: achieved
    working:
      - math: F = Eq = 2.0 \times 10^5 \times 3.2 \times 10^{-19}
        note: The magnitude of the charge gives the size of the force; the sign decides only its direction.
      - math: F = 6.4 \times 10^{-14}\ \text{N}
      - note: The direction is from right to left, opposite the field, because the charge is negative.
  - ask: Two parallel plates $3.0\ \text{cm}$ apart are connected across a $9.0\ \text{V}$ supply. Show that the electric field strength between them is $300\ \text{V m}^{-1}$.
    grade: achieved
    from: "2023"
    working:
      - math: V = 9.0\ \text{V} \qquad d = 3.0\ \text{cm} = 0.030\ \text{m}
        note: The separation is given in centimetres. The relationship works in metres.
      - math: E = \dfrac{V}{d} = \dfrac{9.0\ \text{V}}{0.030\ \text{m}}
      - math: E = 300\ \text{V m}^{-1}
  - ask: An ink droplet carrying a charge of $3.00 \times 10^{-10}\ \text{C}$ is subjected to a force of $6.00 \times 10^{-4}\ \text{N}$ between two plates $2.00\ \text{mm}$ apart. Calculate the voltage across the plates.
    grade: merit
    from: "2025"
    working:
      - math: '\begin{gathered} F = 6.00 \times 10^{-4}\ \text{N} \qquad q = 3.00 \times 10^{-10}\ \text{C} \\[4pt] d = 2.00\ \text{mm} = 2.00 \times 10^{-3}\ \text{m} \end{gathered}'
        note: The separation is given in millimetres. The relationships work in metres.
      - math: F = Eq \quad\Rightarrow\quad E = \dfrac{F}{q}
        note: The field strength found from the force, before the voltage that produces it.
      - math: E = \dfrac{6.00 \times 10^{-4}}{3.00 \times 10^{-10}}
      - math: E = 2.00 \times 10^6\ \text{V m}^{-1}
      - math: E = \dfrac{V}{d} \quad\Rightarrow\quad V = Ed
      - math: V = 2.00 \times 10^6 \times 2.00 \times 10^{-3}
      - math: V = 4.00 \times 10^3\ \text{V}
  - ask: A charged drop of mass $6.0 \times 10^{-15}\ \text{kg}$ is held stationary between two plates $3.0\ \text{mm}$ apart, connected to a $147\ \text{V}$ supply. Calculate the magnitude of the charge on the drop.
    grade: merit
    working:
      - math: '\begin{gathered} m = 6.0 \times 10^{-15}\ \text{kg} \qquad V = 147\ \text{V} \\[4pt] d = 3.0\ \text{mm} = 3.0 \times 10^{-3}\ \text{m} \end{gathered}'
        note: The separation is given in millimetres. The relationships work in metres.
      - math: E = \dfrac{V}{d} = \dfrac{147}{3.0 \times 10^{-3}}
      - math: E = 49 \times 10^{3}
      - math: E = 4.9 \times 10^4\ \text{V m}^{-1}
      - math: F = Eq \quad\Rightarrow\quad q = \dfrac{F_w}{E}
        note: The balance makes the electric force equal the weight, so the weight gives the charge.
      - math: q = \dfrac{6.0 \times 10^{-15} \times 9.8}{4.9 \times 10^4}
      - math: q = 12 \times 10^{-19}
      - math: q = 1.2 \times 10^{-18}\ \text{C}
  - ask: A negatively charged oil drop is held stationary between two horizontal plates, with the upper plate positive. Explain how the two forces acting on the drop combine to keep it stationary.
    grade: merit
    from: "2025"
    working:
      - note: The weight of the drop acts downward, unaffected by the plates.
      - note: The field points from the positive upper plate to the negative lower plate, so downward.
      - note: The charge on the drop is negative, so the electric force on it points opposite the field, upward.
      - note: With the two forces equal in size and opposite in direction, the net force is zero and the drop stays stationary.
  - ask: In one experiment, an oil drop of mass $1.96 \times 10^{-15}\ \text{kg}$ is held stationary between two plates $1.60 \times 10^{-2}\ \text{m}$ apart, connected to a $640\ \text{V}$ supply. Calculate the number of excess electrons on the oil drop, to the nearest whole number.
    grade: excellence
    from: "2024"
    working:
      - math: E = \dfrac{V}{d} = \dfrac{640}{1.60 \times 10^{-2}}
      - math: E = 400 \times 10^{2}
      - math: E = 4.0 \times 10^4\ \text{V m}^{-1}
      - math: q = \dfrac{mg}{E} = \dfrac{1.96 \times 10^{-15} \times 9.8}{4.0 \times 10^4}
        note: The charge has to be found before the number of electrons can be.
      - math: q = 4.8 \times 10^{-19}\ \text{C}
      - math: n = \dfrac{q}{e} = \dfrac{4.8 \times 10^{-19}}{1.60 \times 10^{-19}}
      - math: n = 3
  - ask: A dust particle of mass $2.0 \times 10^{-13}\ \text{kg}$ carries $50$ excess electrons and is held stationary between two horizontal plates connected to a $2450\ \text{V}$ supply. Calculate the separation of the plates.
    grade: excellence
    working:
      - math: q = ne = 50 \times 1.60 \times 10^{-19}
        note: The charge has to be found before the separation that balances it can be.
      - math: q = 80 \times 10^{-19}
      - math: q = 8.0 \times 10^{-18}\ \text{C}
      - math: E = \dfrac{mg}{q} = \dfrac{2.0 \times 10^{-13} \times 9.8}{8.0 \times 10^{-18}}
      - math: E = 2.45 \times 10^5\ \text{V m}^{-1}
      - math: d = \dfrac{V}{E} = \dfrac{2450}{2.45 \times 10^5}
      - math: d = 1000 \times 10^{-5}
      - math: d = 1.0 \times 10^{-2}\ \text{m}
```

---

## Summary

Two parallel plates set up a field that is uniform between them — the same size and the same direction everywhere, from the positive plate to the negative plate — so one number, the field strength $E = \dfrac{V}{d}$, describes it throughout. That field pushes on any charge placed inside it, $F = Eq$, in the field's own direction for a positive charge and against it for a negative one.

A charge's weight never goes away, and where the electric force is made to equal it, $Eq = mg$, the charge hangs still — a balance built from this lesson's field and mechanics' weight, not read off a resource sheet, and Millikan's own method for measuring the electron's charge.

The next lesson asks what the field costs or gives back when a charge is allowed to move through it instead of being held still: energy, not force, from the same field.
