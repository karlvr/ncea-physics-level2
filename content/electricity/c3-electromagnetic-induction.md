# C3—Electromagnetic induction

---

C1 forced a current through a magnetic field and found a force on it. C2 let a single charge move through a field and found the same force by a different route, $F = Bqv$. This lesson reverses the arrangement. Instead of using a magnetic force to make something move, it moves a conductor across the field and reads what the same force produces. This time it is not a push, but a voltage.

A straight conductor carried across a field carries its own free charges through that field with it. The force on them builds up a voltage between the conductor's two ends, $V = BvL$. It is the last relationship the standard asks for. It closes electromagnetism as it opened, with a magnetic field and a moving charge, but with cause and effect exchanged.

---

## The moving rod

A straight conductor pushed across a magnetic field carries its free electrons through that field with it, at the rod's velocity $v$. Each electron is now the moving charge C2 describes, so each one feels a force $F = Bqv$. The direction comes from the same right-hand rule. Point the fingers along the field and the thumb along the direction a positive charge moves. The force pushes flat out of the palm. The electron is negative, so it feels the force the other way, as C2 established.

A conductor moving through a field this way is said to cut the field. The phrase names nothing new. It means a conductor's free charges carried through a field by the conductor's motion. It is the examiner's word for it, so know it on sight.

```figure
caption: Which end of the rod turns negative
steps:
  - graph:
      domain: [0, 6]
      range: [0, 4]
      segments:
        - from: [1, 2]
          to: [5, 2]
          label: rod
        - from: [3, 2]
          to: [3, 3.5]
          arrow: true
          label: v
    note: A rod free to slide moves at $v$, cutting a field that points out of the page. Its free electrons move with it.
  - graph:
      domain: [0, 6]
      range: [0, 4]
      segments:
        - from: [1, 2]
          to: [5, 2]
          label: rod
        - from: [3, 2]
          to: [3, 3.5]
          arrow: true
          label: v
      points:
        - at: [1, 2]
          label: "-"
        - at: [5, 2]
          label: "+"
    note: Thumb up the page along $v$, fingers out of the page along $B$. The palm gives a force on a positive charge to the right, so the force on each electron is to the left. The left end collects the excess electrons.
```

The force acts on every free electron in the rod at once, all pushed the same way along its length. They collect at one end and leave the other short of electrons. The rod now has a negative end and a positive end, the same charge separation A1's plates start with. Nothing placed the charge there directly. The magnetic field did it, acting on charge that was already moving.

An isolated rod stops there. Charge separates until a balance is reached, and nothing more happens. Wired into a complete circuit, the rod-and-rails arrangement the standard's diagrams draw, the rod behaves like a battery. It pushes electrons around the circuit for as long as it keeps moving, and stops the moment it stops.

```practice
caption: direction along the rod
questions:
  - ask: The rod shown is free to slide along horizontal rails, moving to the left at constant velocity. The magnetic field points into the page. State which end of the rod, top or bottom, ends up with an excess of electrons.
    graph:
      domain: [0, 6]
      range: [0, 4]
      segments:
        - from: [3, 1]
          to: [3, 3]
          label: rod
        - from: [3, 2]
          to: [1, 2]
          arrow: true
          label: v
    grade: achieved
    working:
      - note: Apply the right-hand rule to a positive charge. Thumb pointing left, along $v$. Fingers pointing into the page, along $B$.
      - note: The palm faces down the rod, so the force on a positive charge points toward the bottom end.
      - note: The rod's charge carriers are electrons, so the force on them points the other way, up the rod. The top end has the excess electrons.
  - ask: A copper rod is free to slide along two horizontal rails, in a uniform magnetic field. When the rod is given a push, a voltage develops between its two ends. Explain why.
    grade: merit
    working:
      - note: The rod's free electrons move with it, at the rod's own velocity, through the magnetic field.
      - note: Each electron crossing the field feels a force, $F = Bqv$, in the same direction, from the right-hand rule.
      - note: The force pushes the electrons along the rod, so they build up at one end and leave the other short of electrons. That separation of charge is the induced voltage.
```

---

## From force to voltage

Charge does not separate forever. As electrons collect at one end, that end grows negative and the other positive, and a voltage exists between them across the rod's length $L$. A1 defines a field across any separation of charge, $E = \dfrac{V}{d}$. That field pushes back on the next electron, against the force that carried the earlier ones there, by $F = Eq$ from A1. Each electron that moves narrows the difference between the two forces, until they balance. Then no more charge moves.

```figure
caption: From force to voltage
steps:
  - math: F = Bqv
    note: The force on a free electron carried through the field at the rod's velocity $v$. This is C2's relationship, applied to a charge inside a moving conductor.
  - math: Eq = Bqv
    note: As charge separates, the two ends of the rod set up a field along it. That field pushes back on the next charge, by A1's $F = Eq$. Charge keeps moving until the two forces balance.
  - math: E = Bv
    note: The charge $q$ cancels from both sides. The balance point depends only on the field and the speed, not on how much charge moved to reach it.
  - math: V = BvL
    note: A1's $E = \dfrac{V}{d}$ becomes $E = \dfrac{V}{L}$ here, with the rod's length in place of the plate separation. Rearranged, this is the voltage the rod induces across itself.
```

$V = BvL$ is directly proportional to the field, the speed, and the length in the field. Double any one of the three and the voltage doubles. Nothing in the derivation was new. It combined C2's force on a moving charge with A1's field between separated charges.

```figure
caption: Calculating an induced voltage
steps:
  - math: V = BvL
    note: A rod $1.5\ \text{m}$ long moves at $6.0\ \text{m s}^{-1}$ across a field of $0.20\ \text{T}$.
  - math: V = 0.20 \times 6.0 \times 1.5
  - math: V = 1.8\ \text{V}
```

```practice
caption: calculating the induced voltage
questions:
  - ask: A conducting rod of length $1.2\ \text{m}$ moves at $8.0\ \text{m s}^{-1}$ across a magnetic field of $0.25\ \text{T}$, at right angles to both its length and its motion. Calculate the voltage induced between its ends.
    grade: achieved
    working:
      - math: V = BvL
      - math: V = 0.25 \times 8.0 \times 1.2
      - math: V = 2.4\ \text{V}
  - ask: A tractor's boom, $2.0\ \text{m}$ long, moves across a paddock through the vertical component of the Earth's magnetic field, $50\times10^{-6}\ \text{T}$. The voltage induced between its ends is measured as $5.0\times10^{-4}\ \text{V}$. Calculate the speed of the tractor.
    grade: merit
    working:
      - math: V = BvL \quad\Rightarrow\quad v = \dfrac{V}{BL}
      - math: v = \dfrac{5.0\times10^{-4}}{50\times10^{-6} \times 2.0}
      - math: v = 5.0\ \text{m s}^{-1}
  - ask: A conducting rod $0.60\ \text{m}$ long is moved at $4.0\ \text{m s}^{-1}$ between the poles of a large magnet, and has $0.048\ \text{V}$ induced across it. Calculate the strength of the field.
    grade: merit
    working:
      - math: V = BvL \quad\Rightarrow\quad B = \dfrac{V}{vL}
      - math: B = \dfrac{0.048}{4.0 \times 0.60}
      - math: B = 2.0\times10^{-2}\ \text{T}
```

---

## When there is no induced voltage

There are two ways to switch the voltage off, and both come from $F = Bqv$. A rod at rest has $v = 0$, so no force acts on any charge, and nothing separates. A stationary conductor carries no induced voltage, however strong the field around it. A moving rod can also induce nothing if it moves the wrong way. $F = Bqv$ is zero whenever $v$ and $B$ point along the same line, the same condition that zeroes the force in C1 and C2. A rod sliding along field lines, instead of across them, carries its charges along the field and not through it. No force acts on them.

```figure
caption: Moving along the field instead of across it
steps:
  - graph:
      domain: [0, 6]
      range: [0, 4]
      segments:
        - from: [1, 3.3]
          to: [4.5, 3.3]
          arrow: true
          label: B
        - from: [1, 0.7]
          to: [4.5, 0.7]
          arrow: true
          label: B
        - from: [1, 2]
          to: [4.5, 2]
          arrow: true
          label: v
        - from: [3, 0.3]
          to: [3, 3.7]
          label: rod
    note: The rails now run along the field lines instead of across them, so the rod's velocity $v$ points the same way as $B$.
```

The voltage is greatest when the rod moves at right angles to the field. This is the geometry that gives C1 its maximum force and C2 its tightest circular path. That is why every rod-and-rails question draws the rod crossing the field, not running along it. The 2025 report names it as one mark of the stronger candidates: "knew that for a generator, the wire had to move at 90 degrees to the field."

```figure
caption: Three relationships, one geometry
steps:
  - math: F = BIL \qquad F = Bqv \qquad V = BvL
    note: A current, a single charge, and a whole conductor. Three objects moving through the same field at right angles to it, and three different quantities read out.
```

```practice
caption: when the voltage is zero
questions:
  - ask: A rod lies at rest across two horizontal rails, inside a magnetic field. State the voltage induced between its ends, and why.
    grade: achieved
    working:
      - math: V = BvL
      - math: v = 0 \;\Rightarrow\; V = 0
        note: With no motion there is no force on the charges to separate them, so no voltage builds up.
  - ask: A rod turning in a magnetic field passes through the instant where it is moving directly along the field lines rather than across them. State the voltage induced along it at that instant, and why.
    grade: achieved
    working:
      - note: At that instant $v$ and $B$ point along the same line.
      - math: F = Bqv \;\Rightarrow\; F = 0
        note: No force acts on the rod's charges, whatever speed it is turning at.
      - math: V = 0\ \text{V}
  - ask: A rod slides along a pair of rails that run parallel to the magnetic field lines, rather than across them. Explain why no voltage is induced between its ends.
    grade: merit
    working:
      - note: The rod's velocity $v$ is parallel to the field $B$, because the rails run along the field lines rather than across them.
      - note: The force on a moving charge, $F = Bqv$, is zero whenever $v$ and $B$ are parallel. This is the same condition that zeroes the force in C1 and C2.
      - note: With no force on the charges, none of them are pushed along the rod, so no charge separates and the voltage stays at zero.
```

---

## Practice

```practice
questions:
  - ask: A farm irrigator's boom, $8.0\ \text{m}$ long, moves at $5.0\ \text{m s}^{-1}$ across a paddock, through the vertical component of the Earth's magnetic field, $25\times10^{-6}\ \text{T}$. Calculate the voltage induced between the ends of the boom.
    grade: achieved
    from: "2024"
    working:
      - math: V = BvL
      - math: V = 25\times10^{-6} \times 5.0 \times 8.0
      - math: V = 1.0\times10^{-3}\ \text{V}
  - ask: A metal rod, $0.40\ \text{m}$ long, slides along horizontal rails at $2.5\ \text{m s}^{-1}$ through a magnetic field of $0.60\ \text{T}$. Calculate the induced voltage across it.
    grade: achieved
    working:
      - math: V = BvL
      - math: V = 0.60 \times 2.5 \times 0.40
      - math: V = 0.60\ \text{V}
  - ask: State what is meant by a conductor cutting a magnetic field.
    grade: achieved
    working:
      - note: The conductor moves through the field so that its free charges are carried across the field lines by the conductor's motion.
      - note: Each charge then feels a force, $F = Bqv$, and a voltage is induced between the conductor's ends.
  - ask: A farm irrigator's boom moves across a paddock, through the vertical component of the Earth's magnetic field. Use physics principles to explain how a voltage is induced between its two ends.
    grade: merit
    from: "2024"
    working:
      - note: The boom is a metal conductor, so it contains free electrons that are carried along with it as it moves.
      - note: Each electron is now moving through the magnetic field, so it feels a force, $F = Bqv$, from C2. Every electron feels it in the same direction.
      - note: The force pushes the electrons along the boom, so one end builds up an excess of electrons and the other a shortage. That separation of charge is the induced voltage.
  - ask: A rod moving at $6.0\ \text{m s}^{-1}$ through a $0.30\ \text{T}$ field has $0.90\ \text{V}$ induced across it. Calculate the length of the rod in the field.
    grade: merit
    working:
      - math: V = BvL \quad\Rightarrow\quad L = \dfrac{V}{Bv}
      - math: L = \dfrac{0.90}{0.30 \times 6.0}
      - math: L = 0.50\ \text{m}
  - ask: A rod induces a maximum voltage of $0.80\ \text{V}$ when it moves at right angles to a magnetic field, at a certain speed. What voltage would be induced if the same rod, at the same speed, instead moved directly along the field lines?
    grade: merit
    working:
      - note: "$V = BvL$ holds only when $v$ is at right angles to $B$. Here the rod moves along the field, so the angle between $v$ and $B$ is zero."
      - note: $F = Bqv$ is zero whenever $v$ and $B$ are parallel, so none of the rod's charges are pushed along it.
      - math: V = 0\ \text{V}
        note: No force, so no charge separation, so no induced voltage. The $0.80\ \text{V}$ figure describes a different motion and plays no part in this one.
  - ask: A generator's coil turns in a magnetic field. Use physics principles to explain the position side AB of the coil must be in, relative to the field, to induce the maximum voltage.
    grade: merit
    from: "2025"
    working:
      - note: Side AB must be moving at right angles to the field lines, cutting across them.
      - math: F = Bqv
        note: The force on the free charges in the side is greatest when their velocity crosses the field at right angles, and zero when they move along the field.
      - math: V = BvL
        note: The greatest force separates the most charge, so the induced voltage is greatest at that position. It falls to zero at the instant the side moves along the field lines.
  - ask: A metal rod of length $0.50\ \text{m}$ rests across two parallel rails connected by a total resistance of $0.80\ \Omega$, in a magnetic field of $0.020\ \text{T}$. The rod is pushed so that it moves at a constant $4.0\ \text{m s}^{-1}$. Calculate the force needed to keep the rod moving at this constant speed.
    grade: excellence
    working:
      - math: V = BvL
        note: First find the voltage the moving rod induces across itself.
      - math: V = 0.020 \times 4.0 \times 0.50 = 0.040\ \text{V}
      - math: I = \dfrac{V}{R} = \dfrac{0.040}{0.80} = 0.050\ \text{A}
        note: The rails and rod form a complete circuit, so this voltage drives a current through the total resistance.
      - math: F = BIL = 0.020 \times 0.050 \times 0.50 = 5.0\times10^{-4}\ \text{N}
        note: The rod is now a current-carrying conductor in the field, so it feels the force from C1. The force opposes the rod's motion.
      - math: F_{applied} = 5.0\times10^{-4}\ \text{N}
        note: Constant speed means balanced forces, so the applied force must equal the force opposing the rod.
  - ask: A metal rod rests across two horizontal rails that are joined by a resistor, forming a complete circuit, all inside a uniform magnetic field. The rod is given a push and rolls freely along the rails. Use physics principles to explain why the rod gradually slows down.
    grade: excellence
    from: "2023"
    working:
      - note: The moving rod induces a voltage across itself, as $V = BvL$ describes.
      - note: Because the circuit is complete, this voltage drives a current around it, through the rod and the resistor.
      - note: The rod is now a current-carrying conductor in the magnetic field, so it feels a force, $F = BIL$, from C1.
      - note: By the right-hand rule, this force acts opposite to the rod's own motion.
      - note: An opposing force means the rod decelerates. As it slows, the induced voltage, the current and the opposing force all shrink, so the rod loses speed gradually until it comes to rest.
```

---

## Summary

A conductor moving through a field carries its own charges through that field. $F = Bqv$ pushes them along its length until the voltage they build reaches $V = BvL$, and then the pushing stops. The chain runs from motion to voltage. The voltage is zero for a stationary conductor, and for one moving along the field instead of across it.

This is the motor effect in reverse. C1 forced a current through a field and found a force. C2 let a single charge move through a field and found a force. C3 lets a whole conductor move through a field and reads a voltage from the same force. Generators are built on this, though the standard asks nothing about how the parts of one fit together.

This is the last lesson of the standard. From here the preparation is past papers, sat under timed conditions and marked against the schedule for the same year.
