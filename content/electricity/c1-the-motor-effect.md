# C1—The motor effect

---

Module B found how current, voltage and resistance behave inside a circuit, and ended with power and combined circuits. This module asks what a current does outside a circuit. A wire that carries a current through a magnetic field feels a force. AS91173 calls this the motor effect.

The standard uses motors and generators only as the setting for a question, not as content of their own. How the current enters the coil, how the coil is mounted, and how it keeps turning are not examined. The force the field puts on a current is examined: its size, and its direction.

---

## The force on a current in a field

A magnetic field is a region of space where a magnet, or a wire that carries a current, feels a force. A field exists around every magnet and around every current. The field has a strength $B$. Its unit is the tesla, $\text{T}$. A stronger field puts a larger force on the same current.

A straight wire that carries a conventional current $I$ across the field feels a force. The force comes from the field acting on the moving charges inside the wire. The size of the force is $F = BIL$, where $L$ is the length of wire inside the field, in metres. A larger current, a stronger field or a longer length inside the field each give a larger force. Wire outside the field adds nothing to $L$, however much of it there is.

```figure
caption: The force on a current in a field
steps:
  - math: F = BIL
    note: The relationship on the resource sheet, for a current crossing the field at right angles.
  - math: F = 0.25 \times 5.0 \times 0.40
    note: Substitute the field strength in tesla, the current in amps, and the length of wire inside the field in metres.
  - math: F = 0.50\ \text{N}
```

This gives the size of the force. It tells you nothing about which way the force points.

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
      - math: F = BIL \quad\Rightarrow\quad B = \dfrac{F}{IL}
        note: Rearrange before substituting, rather than substituting into the original form and rearranging after.
      - math: B = \dfrac{0.60}{8.0 \times 0.25}
      - math: B = 0.30\ \text{T}
  - ask: A wire $0.40\ \text{m}$ long, crossing a magnetic field of strength $0.50\ \text{T}$ at right angles, feels a force of $2.0\ \text{N}$. Calculate the current in the wire.
    grade: merit
    working:
      - math: F = BIL \quad\Rightarrow\quad I = \dfrac{F}{BL}
      - math: I = \dfrac{2.0}{0.50 \times 0.40}
      - math: I = 10\ \text{A}
```

---

## Direction: the right-hand rule

A magnetic field has a direction as well as a strength. The direction of the field is the direction a compass needle points in it. Outside a magnet, the field runs from the north pole to the south pole. The force on a current that crosses the field is at right angles to both the field and the current. Three directions at right angles to each other need three dimensions. A flat diagram can show only two, so a rule of the hand finds the third.

Hold the right hand flat. Point the fingers along the field. Point the thumb along the conventional current, the direction a positive charge would move. The force on the wire points straight out of the palm.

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
    note: A wire lies flat on a bench, viewed from directly above. The field points east and the current flows south along the wire, perpendicular to the field, so the force is at full strength. Point the fingers east and the thumb south. The palm faces straight up, so the force lifts the wire off the bench.
```

The same rule also finds a missing field. If the question gives the current and the force, turn the hand until the thumb points along the current and the palm faces along the force. The fingers then point along the field.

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

$F = BIL$ gives the force on a wire that crosses the field at right angles. This is the largest force the field can put on that current. If the wire is turned until it runs along the field lines, the force falls to zero, however large the current. The wire no longer crosses the field. Only a current that crosses the field feels a force from it. Between the two positions the force is smaller than $BIL$ and larger than zero. The questions in the standard use the two extremes.

```figure
caption: Turning the wire in the field
steps:
  - math: F = 0.40 \times 3.0 \times 0.25 = 0.30\ \text{N}
    note: Current at right angles to the field. The full length feels the push.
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
      - note: The largest possible force, because the current crosses the field at right angles.
  - ask: The wire above is turned until the current runs parallel to the field instead. State the size of the force now, and explain why it changes.
    grade: merit
    working:
      - math: F = 0\ \text{N}
      - note: The current now runs along the field instead of across it.
      - note: Only a current that crosses a field feels a force from it, so a current parallel to the field feels none.
```

A coil in a motor has two sides that cross the field and two sides that run along it. The two sides that cross the field feel the full force. The two sides that run along it feel none.

---

## Motors as context

A motor is a coil of wire that is free to turn in a magnetic field. The standard asks why the coil turns, never how the motor is built.

A coil is a loop of wire. The current flows round the loop, so it runs one way along one side and the opposite way along the side across from it. When both of these sides cross the field at right angles, both feel the full force $F = BIL$. The current runs in opposite directions along the two sides, so the right-hand rule gives opposite directions for the two forces. One side is pushed one way and the other side is pushed the opposite way, so the coil turns. The two sides that connect them usually run along the field, so they feel no force.

The standard does not ask how the current continues to flow as the coil turns, or what carries it in and out. The parts of a motor are not examinable, only the force they produce.

```practice
caption: coils
questions:
  - ask: One side of a coil with 20 turns of wire, each $0.40\ \text{m}$ long, lies at right angles to a magnetic field of strength $1.2\ \text{T}$. The whole side feels a total force of $9.6\ \text{N}$. Calculate the current in the coil.
    grade: merit
    from: "2025"
    working:
      - math: F = BIL \quad\Rightarrow\quad I_{tot} = \dfrac{F}{BL}
        note: Each of the twenty turns adds its own length to the side, so this current is the combined current of all the turns.
      - math: I_{tot} = \dfrac{9.6}{1.2 \times 0.40} = 20\ \text{A}
      - math: I = \dfrac{20}{20} = 1.0\ \text{A}
        note: The same current flows through every turn, so the coil's own current is the combined current divided by the number of turns.
  - ask: A rectangular coil is free to rotate in a uniform magnetic field. Two opposite sides of the coil lie at right angles to the field. Because the coil forms a loop, the current runs one way along one of these sides and the opposite way along the other. Use physics principles to explain why the coil turns.
    grade: excellence
    working:
      - note: Both sides cross the field at right angles, so both feel the full force $F = BIL$.
      - note: The current runs opposite ways along the two sides, so by the right-hand rule the forces on them point in opposite directions.
      - note: Equal forces in opposite directions, on opposite sides of the coil, push it round. The coil turns.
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
      - note: "The palm then faces up the page: the force on the wire points up the page."
  - ask: State the direction of the magnetic field in the space between the two poles of a horseshoe magnet.
    grade: achieved
    working:
      - note: From the north pole to the south pole. A magnet has a north pole and a south pole, not positive and negative ends.
  - ask: State the two conditions a wire must meet to feel a force from a magnetic field.
    grade: achieved
    working:
      - note: The wire must carry a current.
      - note: The current must cross the field lines rather than run along them. The force is greatest at right angles to the field and zero parallel to it.
  - ask: A wire $0.20\ \text{m}$ long, crossing a magnetic field of strength $0.80\ \text{T}$ at right angles, carries a current of $6.0\ \text{A}$. A second wire, the same length and current, runs parallel to the same field instead. Calculate the force on each wire.
    grade: achieved
    working:
      - math: F = BIL = 0.80 \times 6.0 \times 0.20
      - math: F = 0.96\ \text{N}
        note: The first wire, crossing the field at right angles.
      - math: F = 0\ \text{N}
        note: The second wire, running along the field. No force, however large the current.
  - ask: A wire $0.60\ \text{m}$ long, crossing a magnetic field at right angles, carries a current of $3.0\ \text{A}$ and feels a force of $0.36\ \text{N}$. Calculate the strength of the field.
    grade: merit
    working:
      - math: F = BIL \quad\Rightarrow\quad B = \dfrac{F}{IL}
      - math: B = \dfrac{0.36}{3.0 \times 0.60}
      - math: B = 0.20\ \text{T}
  - ask: A metal rod rests across two horizontal rails $0.80\ \text{m}$ apart, in a magnetic field of strength $6.0 \times 10^{-3}\ \text{T}$. The rails are connected to a $100\ \text{V}$ supply, and the total resistance of the circuit is $40\ \text{Ω}$. Calculate the force on the rod.
    grade: merit
    from: "2023"
    working:
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R} = \dfrac{100}{40} = 2.5\ \text{A}
        note: The force needs the current. The question gives only the voltage and resistance that produce it.
      - math: F = BIL
      - math: F = 6.0 \times 10^{-3} \times 2.5 \times 0.80
      - math: F = 1.2 \times 10^{-2}\ \text{N}
  - ask: A wire carries a current of $5.0\ \text{A}$, crossing a magnetic field of strength $0.60\ \text{T}$ at right angles, and feels a force of $1.5\ \text{N}$. Calculate the length of wire inside the field.
    grade: merit
    working:
      - math: F = BIL \quad\Rightarrow\quad L = \dfrac{F}{BI}
      - math: L = \dfrac{1.5}{0.60 \times 5.0}
      - math: L = 0.50\ \text{m}
  - ask: A rectangular coil in a motor has side AB at right angles to the magnetic field and side BC parallel to it. The same current flows in both sides. State the force on side BC, and use physics principles to explain why it differs from the force on side AB.
    grade: merit
    from: "2025"
    working:
      - math: F = 0\ \text{N}
        note: The force on side BC.
      - note: Side AB crosses the field at right angles, so it feels the full force $F = BIL$.
      - note: Side BC runs parallel to the field, so its current does not cross the field lines. Only a current that crosses a field feels a push, so BC feels none, however large the current.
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

A current that crosses a magnetic field feels a force, $F = BIL$, where $B$ is the field strength, $I$ is the current, and $L$ is the length of wire inside the field. The right-hand rule gives the direction. Point the fingers along the field and the thumb along the conventional current. The force points straight out of the palm.

The force is greatest when the current crosses the field at right angles, and zero when it runs parallel to the field. The two sides of a coil carry current in opposite directions, so they feel opposite forces, and the coil turns. The standard asks nothing about how the current keeps flowing as the coil turns.

The next lesson keeps the same rule, but replaces the wire with a single charged particle that moves through the field. The motion of the particle takes the place of the current.
