# A1—The uniform electric field

---

Mechanics builds its forces from contact and from weight: a push, a pull, a spring's stretch, $F_w = mg$ pulling everything down. Electricity adds a force with nothing touching. A charge inside a field feels a push because the field is there. The simplest field the standard sets is the one between two parallel charged plates, uniform between them. This lesson finds the strength of that field and what it does to a charge inside it.

The two relationships come from the resource sheet: $E = \dfrac{V}{d}$ for the field, and $F = Eq$ for the push it gives a charge. The lesson ends with a force from mechanics: a charged drop held still between the plates, because the electric force pushing it one way balances its weight pulling the other.

---

## The field between the plates

Connect two flat, parallel plates to a cell or a power supply. One becomes positively charged, and the other negatively charged by the same amount. A field appears between them: a region where any charge placed there feels a force, whether or not a charge is there. The field points from the positive plate to the negative plate. It is uniform: the same size and the same direction at every point between the plates.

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

A field line carries two pieces of information. Its direction shows the direction of the force a positive charge would feel there. The even spacing shows the field has the same strength everywhere between the plates. Only very close to the edges of the plates does the field weaken and curve outward. Well inside them it keeps the same straight, even pattern, and the standard's questions treat it as uniform throughout.

Because the direction and strength do not change, a single number describes the whole field.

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

Field strength $E$ says how strong the field is between the plates. It depends on two things: the voltage $V$ across them, set by the supply, and the distance $d$ between them.

```figure
caption: Finding the field strength
steps:
  - math: V = 6.0\ \text{V} \qquad d = 2.0\ \text{cm} = 0.020\ \text{m}
    note: Two plates $2.0\ \text{cm}$ apart, connected to a $6.0\ \text{V}$ cell. The separation is given in centimetres, and the relationship works in metres.
  - math: E = \dfrac{V}{d}
  - math: E = \dfrac{6.0\ \text{V}}{0.020\ \text{m}}
  - math: E = 300\ \text{V m}^{-1}
```

Doubling the voltage doubles the field. Doubling the separation halves the field for the same voltage, because the same voltage is spread over twice the distance. Field strength has the unit $\text{V m}^{-1}$. Because $F = Eq$ gives the same quantity as force per charge, $\text{N C}^{-1}$ is also correct, and the examiner accepts either.

Field strength is a single number. The force on any charge inside the field comes from it.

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

A charge $q$ anywhere inside the field feels a force $F = Eq$. The relationship is the same for every charge, because the field is uniform. A larger charge feels a proportionally larger force. A charge near one plate feels the same force as one in the middle, because the field does not change across the gap.

```figure
caption: Finding the force on a charge
steps:
  - math: F = Eq
    note: The same field as before, now with a charge of $4.0 \times 10^{-6}\ \text{C}$ placed inside it.
  - math: F = 300 \times 4.0 \times 10^{-6}
  - math: F = 1200 \times 10^{-6}
  - math: F = 1.2 \times 10^{-3}\ \text{N}
```

The direction depends on the sign of the charge, not on the field alone. A positive charge feels a force in the direction of the field, from the positive plate toward the negative one. A negative charge feels the reverse: a force toward the positive plate, against the field. An object with no charge feels no force, however strong the field. $F = Eq$ with $q = 0$ is zero. The 2025 report's Not Achieved list includes candidates who *stated that an object with no charge experienced an electrostatic force when in a uniform electric field*.

A charge that enters the field from the side, moving parallel to the plates, keeps that sideways motion, because the force acts only across the gap. Across the gap the constant force gives a constant acceleration, as gravity does for a projectile in mechanics. The charge curves toward one plate along a parabola. A positive charge curves toward the negative plate, and a negative charge toward the positive plate.

Field strength and force on a charge answer two separate questions: what the field is, and what it does to a charge inside it. A problem that gives only a voltage and a charge asks both in sequence.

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
      - note: Zero. $F = Eq$, and with $q = 0$ the field has nothing to push on, however strong it is.
  - ask: Two plates $0.40\ \text{m}$ apart are connected to a $120\ \text{V}$ supply. Calculate the force on a charge of $5.0 \times 10^{-9}\ \text{C}$ placed between them.
    grade: merit
    working:
      - math: E = \dfrac{V}{d} = \dfrac{120}{0.40}
        note: Field strength first. The force depends on the field, not directly on the voltage.
      - math: E = 300\ \text{V m}^{-1}
      - math: F = Eq = 300 \times 5.0 \times 10^{-9}
      - math: F = 1500 \times 10^{-9}
      - math: F = 1.5 \times 10^{-6}\ \text{N}
```

---

## Balancing the electric force and weight

A charge inside the field also has weight, $F_w = mg$, acting straight down whatever the field does. For the right combination of voltage, charge and mass, the electric force cancels the weight exactly, and the charge hangs still in the field. Millikan's oil-drop experiment used this balance to measure the charge on a single electron.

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

Millikan's drops picked up a negative charge from friction as they were sprayed between the plates. For the electric force on a negative charge to point upward, against its weight, the field must point downward. That is the arrangement drawn earlier, with the upper plate positive.

A drop that stays still has a net force of zero, which is the condition for equilibrium in mechanics. Only two forces act on the drop, so the two are equal in size and opposite in direction: the electric force $Eq$ upward, and the weight $mg$ downward.

$Eq = mg$ is on no resource sheet. It exists only where this lesson's electric force meets weight from mechanics. The sheet carries neither $F_w = mg$ nor the value of $g$. The question supplies $g = 9.8\ \text{m s}^{-2}$. The electric force also depends on the voltage through $E = \dfrac{V}{d}$, so all three relationships in this lesson combine into one equation.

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
    note: Rearranged for the voltage, the quantity the supply sets.
  - math: V = \dfrac{5.0 \times 10^{-15}\ \text{kg} \times 9.8\ \text{m s}^{-2} \times 2.0 \times 10^{-3}\ \text{m}}{7.0 \times 10^{-19}\ \text{C}}
  - math: V = 14 \times 10^{1}
  - math: V = 1.4 \times 10^{2}\ \text{V}
```

The method is the same whichever quantity a question asks for: the voltage, the charge on the drop, or its mass. State the balance, substitute the field strength, and solve for the one unknown. The balance says what keeps the drop still, not what happens once it moves.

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
      - note: Only two forces act on the drop, the electric force from the field and its weight.
      - note: Two forces sum to zero only when they are equal in size and opposite in direction, so the electric force equals the weight.
  - ask: A charged drop of mass $8.0 \times 10^{-15}\ \text{kg}$ carries a charge of magnitude $1.4 \times 10^{-18}\ \text{C}$ and is held stationary between two plates $5.0\ \text{mm}$ apart. Calculate the voltage across the plates.
    grade: merit
    working:
      - math: '\begin{gathered} m = 8.0 \times 10^{-15}\ \text{kg} \qquad q = 1.4 \times 10^{-18}\ \text{C} \\[4pt] d = 5.0\ \text{mm} = 5.0 \times 10^{-3}\ \text{m} \end{gathered}'
        note: The separation is given in millimetres. The relationships work in metres.
      - math: F_w = mg = 8.0 \times 10^{-15} \times 9.8 = 78.4 \times 10^{-15}
        note: The weight the electric force must match.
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
  - ask: State what the direction of a field line shows, and what the even spacing of the field lines between two parallel plates shows.
    grade: achieved
    working:
      - note: The direction of a field line is the direction of the force a positive charge would feel there, from the positive plate toward the negative plate.
      - note: Even spacing shows the field has the same strength at every point between the plates. The field is uniform.
  - ask: A charge of $-3.2 \times 10^{-19}\ \text{C}$ sits in a field of strength $2.0 \times 10^5\ \text{V m}^{-1}$, pointing from left to right. Calculate the size of the force on the charge, and state its direction.
    grade: achieved
    working:
      - math: F = Eq = 2.0 \times 10^5 \times 3.2 \times 10^{-19}
        note: The magnitude of the charge gives the size of the force. The sign decides only its direction.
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
        note: Find the field strength from the force, then the voltage that produces it.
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
  - ask: An electron moves between two parallel plates. Explain why the size of the electric force on it is the same at every point between the plates.
    grade: merit
    from: "2023"
    working:
      - note: The field between the plates is uniform. It has the same strength $E$ at every point between them.
      - math: F = Eq
        note: The force on the electron depends only on the field strength and the electron's charge, and neither changes as it moves.
      - note: The force is therefore constant in size, and in direction, wherever the electron is between the plates.
  - ask: An electron enters the field between two horizontal plates from the side, moving parallel to the plates. The upper plate is positive. Use physics principles to describe the path the electron follows inside the field, referring to the force on it and the force's direction.
    grade: merit
    from: "2024"
    working:
      - note: The field points downward, from the positive upper plate to the negative lower plate. The electron is negative, so the electric force on it points upward, toward the positive plate.
      - note: The field is uniform, so the force is constant, and the electron's acceleration toward the upper plate is constant too.
      - note: Nothing acts on the electron along the plates, so its sideways velocity does not change. A constant sideways velocity with a constant acceleration across the gap is projectile motion, and the electron curves upward along a parabola.
  - ask: In one experiment, an oil drop of mass $1.96 \times 10^{-15}\ \text{kg}$ is held stationary between two plates $1.60 \times 10^{-2}\ \text{m}$ apart, connected to a $640\ \text{V}$ supply. Calculate the number of excess electrons on the oil drop, to the nearest whole number.
    grade: excellence
    from: "2024"
    working:
      - math: E = \dfrac{V}{d} = \dfrac{640}{1.60 \times 10^{-2}}
      - math: E = 400 \times 10^{2}
      - math: E = 4.0 \times 10^4\ \text{V m}^{-1}
      - math: q = \dfrac{mg}{E} = \dfrac{1.96 \times 10^{-15} \times 9.8}{4.0 \times 10^4}
        note: Find the charge first, then the number of electrons.
      - math: q = 4.8 \times 10^{-19}\ \text{C}
      - math: n = \dfrac{q}{e} = \dfrac{4.8 \times 10^{-19}}{1.60 \times 10^{-19}}
      - math: n = 3
  - ask: A dust particle of mass $2.0 \times 10^{-13}\ \text{kg}$ carries $50$ excess electrons and is held stationary between two horizontal plates connected to a $2450\ \text{V}$ supply. Calculate the separation of the plates.
    grade: excellence
    working:
      - math: q = ne = 50 \times 1.60 \times 10^{-19}
        note: Find the charge first, then the separation that balances it.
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

Two parallel plates set up a field that is uniform between them: the same size and the same direction everywhere, from the positive plate to the negative plate. One number, the field strength $E = \dfrac{V}{d}$, describes it throughout. The field pushes on any charge inside it, $F = Eq$, in the direction of the field for a positive charge and against it for a negative one.

A charge's weight never goes away. Where the electric force equals it, $Eq = mg$, the charge hangs still. This balance combines the field from this lesson with weight from mechanics, and is not on the resource sheet. It was Millikan's method for measuring the electron's charge.

The next lesson asks what energy a charge gains or loses when it moves through the field instead of being held still.
