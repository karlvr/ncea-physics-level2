# C1—The motor effect

---

Module B worked out how current, voltage and resistance behave inside a circuit, closing with power and the combined arrangement the exam sets. This module turns from what happens inside a circuit to what a current can do outside it: run a current through a magnetic field, and the wire carrying it feels a mechanical force. AS91173 calls this the motor effect.

The standard allows motors and generators only as a setting for a question, not as content of their own: how the current is fed in, the coil's mounting, how it keeps turning are not examined. What is examined is the force the field puts on a current—how large it is, and which way it points.

---

## The force on a current in a field

A magnetic field has a strength, $B$, measured in tesla ($\text{T}$), in the same way an electric field's strength was measured in volts per metre. A straight length of wire carrying a current $I$—conventional current, as in Module B—feels a force when it crosses that field. The size of the force is $F = BIL$, where $L$ is the length of wire that actually lies inside the field, in metres; wire outside the field, however much of it there is, contributes nothing to $L$.

```figure
caption: The force on a current in a field
steps:
  - math: F = BIL
    note: The relationship on the resource sheet, for a current crossing the field at right angles.
  - math: F = 0.25 \times 5.0 \times 0.40
    note: Substitute the field strength in tesla, the current in amps, and the length of wire inside the field in metres.
  - math: F = 0.50\ \text{N}
```

This gives the size of the force. It says nothing about which way it points.

```practice
caption: the force on a current
questions:
  - ask: A straight wire $0.40\ \text{m}$ long carries a current of $5.0\ \text{A}$, crossing a magnetic field of strength $0.20\ \text{T}$ at right angles. Calculate the force on the wire.
    grade: achieved
    working:
      - math: F = BIL
      - math: F = 0.20 \times 5.0 \times 0.40
      - math: F = 0.40\ \text{N}
  - ask: A straight wire $0.50\ \text{m}$ long carries a current of $8.0\ \text{A}$, crossing a magnetic field of strength $0.15\ \text{T}$ at right angles. Calculate the force on the wire.
    grade: achieved
    working:
      - math: F = BIL
      - math: F = 0.15 \times 8.0 \times 0.50
      - math: F = 0.60\ \text{N}
  - ask: A wire $0.25\ \text{m}$ long, crossing a magnetic field at right angles, carries a current of $8.0\ \text{A}$ and feels a force of $0.60\ \text{N}$. Calculate the strength of the field.
    grade: merit
    working:
      - math: F = BIL \qquad\Rightarrow\qquad B = \dfrac{F}{IL}
        note: Rearrange before substituting, rather than substituting into the original form and rearranging after.
      - math: B = \dfrac{0.60}{8.0 \times 0.25}
      - math: B = 0.30\ \text{T}
  - ask: A wire $0.40\ \text{m}$ long, crossing a magnetic field of strength $0.50\ \text{T}$ at right angles, feels a force of $2.0\ \text{N}$. Calculate the current in the wire.
    grade: merit
    working:
      - math: F = BIL \qquad\Rightarrow\qquad I = \dfrac{F}{BL}
      - math: I = \dfrac{2.0}{0.50 \times 0.40}
      - math: I = 10\ \text{A}
```

---

## Direction: the right-hand rule

A magnetic field has a direction as well as a strength: outside a magnet, by convention, it runs from the north pole to the south. The force on a current crossing that field is perpendicular to both the field and the current—a direction in three dimensions that a flat diagram cannot show directly, so it is found with a rule rather than read off a picture.

Point the fingers of the right hand along the field, the thumb along the conventional current, and the force pushes flat out of the palm.

```figure
caption: The right-hand rule, seen from above
steps:
  - graph:
      domain: [-0.5, 3.5]
      range: [-0.5, 3.5]
      segments:
        - from: [0, 1.5]
          to: [3, 1.5]
          arrow: true
          label: field
          color: a
        - from: [1.5, 3]
          to: [1.5, 0]
          arrow: true
          label: current
          color: b
      xlabel: east
      ylabel: north
    note: A wire lies flat on a bench, viewed from directly above. The field points east and the current flows south along the wire, perpendicular to it, so the force is at full strength. Point the fingers east, the thumb south, and the palm faces straight up—the force lifts the wire off the bench.
```

The same rule runs backwards. Given the current and the force, turning the hand until the thumb and the palm match them shows where the fingers—and so the field—point.

```practice
caption: direction
questions:
  - ask: The diagram shows a wire lying flat on a bench, viewed from directly above. State the direction of the force on the wire.
    graph:
      domain: [-0.5, 3.5]
      range: [-0.5, 3.5]
      segments:
        - from: [1.5, 0]
          to: [1.5, 3]
          arrow: true
          label: field
          color: a
        - from: [3, 1.5]
          to: [0, 1.5]
          arrow: true
          label: current
          color: b
      xlabel: east
      ylabel: north
    grade: achieved
    working:
      - note: Field and current are perpendicular, so the force is at full strength.
      - note: Point the fingers north, the thumb west, and the palm faces down.
      - note: The force is vertically downward, into the bench.
  - ask: A horizontal wire passes between two magnetic poles, P on the left and Q on the right, carrying a current directly out of the page. The wire feels a force vertically downward. State which pole is the north pole.
    grade: achieved
    from: "2025"
    working:
      - note: The current is out of the page and the force is downward.
      - note: "Point the thumb out of the page along the current, and turn the hand until the palm faces down: the fingers point from Q toward P."
      - note: The field runs from Q to P, and a field runs from north to south, so Q is the north pole.
```

---

## Maximum and zero force

$F = BIL$ is the force on a wire crossing the field at right angles—the strongest arrangement possible. Turn the same wire until it runs along the field lines instead, and the force drops to nothing, however large the current: the wire no longer crosses the field, and only the current that crosses it can feel a push.

```figure
caption: Turning the wire in the field
steps:
  - math: F = 0.40 \times 3.0 \times 0.25 = 0.30\ \text{N}
    note: Current at right angles to the field—the full length feels the push.
  - math: F = 0\ \text{N}
    note: The same wire turned to run along the field lines instead. No force at all, whatever the current.
```

```practice
caption: maximum and zero
questions:
  - ask: A wire $0.20\ \text{m}$ long carries a current of $5.0\ \text{A}$, crossing a magnetic field of $0.40\ \text{T}$ at right angles. Calculate the force on the wire, and state whether this is the largest or smallest possible force for this current and field.
    grade: achieved
    working:
      - math: F = BIL = 0.40 \times 5.0 \times 0.20
      - math: F = 0.40\ \text{N}
      - note: The largest possible force, since the current crosses the field at right angles.
  - ask: The wire above is turned until the current runs parallel to the field instead. State the size of the force now, and explain why it changes.
    grade: merit
    working:
      - math: F = 0\ \text{N}
      - note: The current now runs along the field instead of across it.
      - note: Only the part of a current that crosses a field can feel a force from it, so a current running parallel to the field feels none at all.
```

A coil built from two sides crossing the field and two sides running along it puts both extremes to work at once.

---

## Motors as context

A coil of wire, free to turn in a magnetic field, is a motor—and the question the standard asks about it is why the coil turns, never how it is built.

A coil is a loop, so the current runs one way along one side and the opposite way along the side across from it. Where both sides cross the field at right angles, both feel the full force $F = BIL$—but because the current runs opposite ways along them, the right-hand rule gives opposite directions for the two forces. One side is pushed one way, the other pushed the opposite way, and the coil turns. The sides connecting them usually run along the field instead of across it, so they feel no force at all.

Beyond this, the standard does not ask how the current continues to flow as the coil turns, or what carries it in and out: the parts of a motor are not examinable, only the force they produce.

```practice
caption: coils
questions:
  - ask: One side of a coil with 20 turns of wire, each $0.40\ \text{m}$ long, lies at right angles to a magnetic field of strength $1.2\ \text{T}$. The whole side feels a total force of $9.6\ \text{N}$. Calculate the current in the coil.
    grade: merit
    from: "2025"
    working:
      - math: F = BIL \qquad\Rightarrow\qquad I_{tot} = \dfrac{F}{BL}
        note: Each of the twenty turns adds its own length to the side, so the current this gives is the combined current of all the turns together.
      - math: I_{tot} = \dfrac{9.6}{1.2 \times 0.40} = 20\ \text{A}
      - math: I = \dfrac{20}{20} = 1.0\ \text{A}
        note: The same current flows through every turn, so the coil's own current is the combined current divided by the number of turns.
  - ask: A rectangular coil is free to rotate in a uniform magnetic field. Two opposite sides of the coil lie at right angles to the field. Because the coil forms a loop, the current runs one way along one of these sides and the opposite way along the other. Use physics principles to explain why the coil turns.
    grade: excellence
    working:
      - note: Both sides cross the field at right angles, so both feel the full force $F = BIL$.
      - note: The current runs opposite ways along the two sides, so by the right-hand rule the forces on them point in opposite directions.
      - note: Equal forces in opposite directions, on opposite sides of the coil, push it round—so the coil turns.
```

---

## Practice

```practice
questions:
  - ask: A straight wire $0.30\ \text{m}$ long carries a current of $4.0\ \text{A}$, crossing a magnetic field of strength $0.50\ \text{T}$ at right angles. Calculate the force on the wire.
    grade: achieved
    working:
      - math: F = BIL
      - math: F = 0.50 \times 4.0 \times 0.30
      - math: F = 0.60\ \text{N}
  - ask: A wire carries a current directly out of the page, crossing a magnetic field that points to the right, drawn in the page. State the direction of the force on the wire.
    grade: achieved
    working:
      - note: Point the fingers to the right, along the field.
      - note: Point the thumb out of the page, along the current.
      - note: "The palm then faces up the page: the force points vertically upward."
  - ask: A wire $0.20\ \text{m}$ long, crossing a magnetic field of strength $0.80\ \text{T}$ at right angles, carries a current of $6.0\ \text{A}$. A second wire, the same length and current, runs parallel to the same field instead. Calculate the force on each wire.
    grade: achieved
    working:
      - math: F = BIL = 0.80 \times 6.0 \times 0.20
      - math: F = 0.96\ \text{N}
        note: The first wire, crossing the field at right angles.
      - math: F = 0\ \text{N}
        note: The second wire, running along the field—no force, however large the current.
  - ask: A wire $0.60\ \text{m}$ long, crossing a magnetic field at right angles, carries a current of $3.0\ \text{A}$ and feels a force of $0.36\ \text{N}$. Calculate the strength of the field.
    grade: merit
    working:
      - math: F = BIL \qquad\Rightarrow\qquad B = \dfrac{F}{IL}
      - math: B = \dfrac{0.36}{3.0 \times 0.60}
      - math: B = 0.20\ \text{T}
  - ask: A metal rod rests across two horizontal rails $0.80\ \text{m}$ apart, in a magnetic field of strength $6.0 \times 10^{-3}\ \text{T}$. The rails are connected to a $100\ \text{V}$ supply, and the total resistance of the circuit is $40\ \text{Ω}$. Calculate the force on the rod.
    grade: merit
    from: "2023"
    working:
      - math: V = IR \qquad\Rightarrow\qquad I = \dfrac{V}{R} = \dfrac{100}{40} = 2.5\ \text{A}
        note: The force needs the current, which is not given directly—only the voltage and resistance that produce it.
      - math: F = BIL
      - math: F = 6.0 \times 10^{-3} \times 2.5 \times 0.80
      - math: F = 1.2 \times 10^{-2}\ \text{N}
  - ask: A wire carries a current of $5.0\ \text{A}$, crossing a magnetic field of strength $0.60\ \text{T}$ at right angles, and feels a force of $1.5\ \text{N}$. Calculate the length of wire inside the field.
    grade: merit
    working:
      - math: F = BIL \qquad\Rightarrow\qquad L = \dfrac{F}{BI}
      - math: L = \dfrac{1.5}{0.60 \times 5.0}
      - math: L = 0.50\ \text{m}
  - ask: A copper rod rests across two horizontal rails, in a magnetic field that points vertically downward. When a current is switched on, the rod rolls along the rails. Use physics principles to explain why the rod moves, and why swapping the connections to the battery would send it rolling the other way.
    grade: excellence
    from: "2023"
    working:
      - note: The current-carrying rod lies across the field, so it feels a force $F = BIL$.
      - note: This force pushes the rod horizontally along the rails, so it rolls.
      - note: Swapping the connections reverses the direction of the current, and the right-hand rule then gives the opposite direction for the force, so the rod rolls the other way.
```

---

## Summary

A current crossing a magnetic field feels a force, $F = BIL$, with $B$ the field's strength, $I$ the current, and $L$ the length actually inside the field. The direction follows one rule, stated once for the whole subject: point the fingers along the field, the thumb along the conventional current, and the force pushes flat out of the palm.

The force is greatest when the current crosses the field at right angles and disappears entirely when it runs parallel to it. A coil's two sides, carrying current opposite ways round the loop, feel opposite forces for exactly this reason, and turn it—though the standard asks nothing about how the current keeps flowing as it does.

The next lesson keeps the same rule but replaces the wire with something smaller: a single charged particle moving through a field, its own motion standing in for the current.
