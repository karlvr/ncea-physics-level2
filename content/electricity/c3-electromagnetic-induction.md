# C3—Electromagnetic induction

---

C1 forced a current through a magnetic field and found a force on it. C2 let a single charge move through a field on its own, and found the same force by a different route, $F = Bqv$. This lesson turns the arrangement around: instead of using a magnetic force to make something move, it moves a conductor across the field and reads out what the same force produces — not a push this time, but a voltage.

A straight conductor carried across a field has its own free charges carried through that field with it, and the force on them does something a current-carrying wire alone cannot: it builds up a voltage between the conductor's two ends, $V = BvL$. It is the last relationship the standard asks for, and it closes electromagnetism the way it opened — a magnetic field and a moving charge — with cause and effect exchanged.

---

## The moving rod

A straight conductor pushed across a magnetic field carries its own free electrons through that field along with it, moving at the rod's own velocity $v$. Each electron is now exactly the moving charge C2 describes, so each one feels a force $F = Bqv$. The direction comes from the same right-hand rule: point the fingers of the right hand along the field, the thumb along the direction a positive charge moves, and the force pushes flat out of the palm — and the electron, being negative, feels the force the other way, as C2 established.

A conductor moving through a field this way is said to cut the field. It names nothing new — just a conductor's free charges being carried through a field by the conductor's own motion — but it is the examiner's own word for it, and worth knowing on sight.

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
    note: Thumb up the page along $v$, fingers out of the page along $B$ — the palm gives a force on a positive charge to the right, so the force on each electron is to the left. The left end collects the excess of electrons.
```

The force acts on every free electron in the rod at once, all pushed the same way along its length. They pile up at one end, leaving the other short of electrons — the rod polarises into a negative end and a positive end, the same charge separation A1's plates start with, except nothing placed the charge there directly: the magnetic field did it, acting on charge that was already moving.

Isolated, the rod stops there: charge separates until the balance is reached, and nothing more happens. Wired into a complete circuit instead — the rod-and-rails arrangement the standard's own diagrams draw — the rod behaves like a battery. It goes on pushing electrons around the circuit for as long as it keeps moving, and stops the moment it does.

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
      - note: Apply the right-hand rule to a positive charge — thumb pointing left, along $v$, fingers pointing into the page, along $B$.
      - note: The palm faces down the rod, so the force on a positive charge points toward the bottom end.
      - note: The rod's actual charge carriers are electrons, so the force on them points the other way — up the rod. The top end ends up with the excess of electrons.
  - ask: A copper rod is free to slide along two horizontal rails, in a uniform magnetic field. When the rod is given a push, a voltage develops between its two ends. Explain why.
    grade: merit
    working:
      - note: The rod's free electrons move with it, at the rod's own velocity, through the magnetic field.
      - note: Each electron crossing the field feels a force, $F = Bqv$, in the same direction, from the right-hand rule.
      - note: The force pushes the electrons along the rod, so they build up at one end and leave the other short of electrons — that separation of charge is the induced voltage.
```

---

## From force to voltage

Charge does not go on separating forever. As electrons collect at one end, that end grows negative and the other positive, and a voltage now exists between them — across the rod's length $L$, exactly as A1 defines a field across any separation of charge, $E = \dfrac{V}{d}$. That field pushes back on the next electron arriving, opposing the force that carried the earlier ones there ($F = Eq$, again from A1). Each electron that moves narrows the difference between the two forces, until they exactly balance — and at that point, no more charge moves.

```figure
caption: From force to voltage
steps:
  - math: F = Bqv
    note: The force on a free electron carried through the field at the rod's own velocity $v$ — C2's relationship, applied to a charge already inside a moving conductor.
  - math: Eq = Bqv
    note: As charge separates, the two ends of the rod set up a field along it, and that field pushes back on the next charge exactly as A1's $F = Eq$ describes. Charge keeps moving until the two forces balance.
  - math: E = Bv
    note: The charge $q$ cancels from both sides — the balance point depends only on the field and the speed, not on how much charge moved to reach it.
  - math: V = BvL
    note: A1's $E = \dfrac{V}{d}$ becomes $E = \dfrac{V}{L}$ here, with the rod's own length standing in for the plate separation. Rearranged, this is the voltage the rod has induced across itself.
```

$V = BvL$ grows in direct proportion to the field, the speed, and the length in the field — double any one of the three and the voltage doubles. Nothing in the derivation was new: it used C2's force on a moving charge and A1's field between separated charge, meeting in the one object that is both a mover of charge and a container of it.

```figure
caption: Calculating an induced voltage
steps:
  - math: V = BvL
    note: A rod $1.5\ \text{m}$ long moves at $6.0\ \text{m s}^{-1}$ across a field of $0.20\ \text{T}$.
  - math: V = 0.20 \times 6.0 \times 1.5
  - math: V = 1.8\ \text{V}
    note: A modest field and an ordinary speed still induce a voltage worth measuring — the order of magnitude a hand-cranked generator produces.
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
      - math: V = BvL
      - math: v = \dfrac{V}{BL}
      - math: v = \dfrac{5.0\times10^{-4}}{50\times10^{-6} \times 2.0}
      - math: v = 5.0\ \text{m s}^{-1}
  - ask: A conducting rod $0.60\ \text{m}$ long is moved at $4.0\ \text{m s}^{-1}$ between the poles of a large magnet, and has $0.048\ \text{V}$ induced across it. Calculate the strength of the field.
    grade: merit
    working:
      - math: V = BvL
      - math: B = \dfrac{V}{vL}
      - math: B = \dfrac{0.048}{4.0 \times 0.60}
      - math: B = 2.0\times10^{-2}\ \text{T}
```

---

## When there is no induced voltage

Two ways to switch the voltage off, and both come from $F = Bqv$ itself. A rod sitting still has $v = 0$, so no force acts on any charge, and nothing separates — a stationary conductor carries no induced voltage no matter how strong the field around it is. A moving rod can still induce nothing if it moves the wrong way: $F = Bqv$ vanishes whenever $v$ and $B$ point along the same line, the identical condition that zeroes the force in C1 and C2. A rod sliding along field lines, rather than across them, carries its charges along with the field rather than through it, and no force ever acts on them.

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
    note: The rails now run along the field lines instead of across them, so the rod's velocity $v$ points the same way as $B$ rather than across it.
```

Between the two, the voltage is greatest when the rod moves at right angles to the field — the same geometry that gives C1 its maximum force and C2 its tightest circular path — which is why every rod-and-rails question is drawn with the rod crossing the field, not running along it. The 2025 report names it as one mark of the stronger candidates: "knew that for a generator, the wire had to move at 90 degrees to the field."

```figure
caption: Three relationships, one geometry
steps:
  - math: F = BIL \qquad F = Bqv \qquad V = BvL
    note: A current, a single charge, and a whole conductor — three objects moving through the same field, at right angles to it, three different quantities read out.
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
      - note: The force on a moving charge, $F = Bqv$, is zero whenever $v$ and $B$ are parallel — the same condition that zeroes the force in C1 and C2.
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
  - ask: A farm irrigator's boom moves across a paddock, through the vertical component of the Earth's magnetic field. Use physics principles to explain how a voltage is induced between its two ends.
    grade: merit
    from: "2024"
    working:
      - note: The boom is a metal conductor, so it contains free electrons that are carried along with it as it moves.
      - note: Each electron is now moving through the magnetic field, so it feels a force, $F = Bqv$, from C2 — every electron in the same direction.
      - note: The force pushes the electrons along the boom, so one end builds up an excess of electrons and the other a shortage — that separation of charge is the induced voltage.
  - ask: A rod moving at $6.0\ \text{m s}^{-1}$ through a $0.30\ \text{T}$ field has $0.90\ \text{V}$ induced across it. Calculate the length of the rod in the field.
    grade: merit
    working:
      - math: V = BvL
      - math: L = \dfrac{V}{Bv}
      - math: L = \dfrac{0.90}{0.30 \times 6.0}
      - math: L = 0.50\ \text{m}
  - ask: A rod induces a maximum voltage of $0.80\ \text{V}$ when it moves at right angles to a magnetic field, at a certain speed. What voltage would be induced if the same rod, at the same speed, instead moved directly along the field lines?
    grade: merit
    working:
      - note: "$V = BvL$ only holds when $v$ is at right angles to $B$; here the rod moves along the field instead, so the angle between $v$ and $B$ is zero."
      - note: $F = Bqv$ is zero whenever $v$ and $B$ are parallel, so none of the rod's charges are pushed along it.
      - math: V = 0\ \text{V}
        note: No force, no charge separation, no induced voltage — the $0.80\ \text{V}$ figure describes a different motion and plays no part in this one.
  - ask: A metal rod of length $0.50\ \text{m}$ rests across two parallel rails connected by a total resistance of $0.80\ \Omega$, in a magnetic field of $0.020\ \text{T}$. The rod is pushed so that it moves at a constant $4.0\ \text{m s}^{-1}$. Calculate the force needed to keep the rod moving at this constant speed.
    grade: excellence
    working:
      - math: V = BvL
        note: First find the voltage the moving rod induces across itself.
      - math: V = 0.020 \times 4.0 \times 0.50 = 0.040\ \text{V}
      - math: I = \dfrac{V}{R} = \dfrac{0.040}{0.80} = 0.050\ \text{A}
        note: The rails and rod form a complete circuit, so this voltage drives a current through the total resistance.
      - math: F = BIL = 0.020 \times 0.050 \times 0.50 = 5.0\times10^{-4}\ \text{N}
        note: The rod is now a current-carrying conductor in the field, so it feels the force from C1 — directed to oppose its own motion.
      - math: F_{applied} = 5.0\times10^{-4}\ \text{N}
        note: Constant speed means balanced forces, so the applied force must match the one opposing the rod exactly.
  - ask: A metal rod rests across two horizontal rails that are joined by a resistor, forming a complete circuit, all inside a uniform magnetic field. The rod is given a push and rolls freely along the rails. Use physics principles to explain why the rod gradually slows down.
    grade: excellence
    from: "2023"
    working:
      - note: The moving rod induces a voltage across itself, exactly as $V = BvL$ describes.
      - note: Because the circuit is complete, this voltage drives a current around it, through the rod and the resistor.
      - note: The rod is now a current-carrying conductor sitting in the magnetic field, so it feels a force, $F = BIL$, from the same relationship as C1.
      - note: By the right-hand rule, this force acts opposite to the rod's own motion.
      - note: An opposing force means the rod decelerates. As it slows, the induced voltage, the current and the opposing force all shrink with it, so the rod loses speed gradually until it comes to rest.
```

---

## Summary

A conductor moving through a field carries its own charges through that field, and $F = Bqv$ pushes them along its length until the voltage they build reaches $V = BvL$ and the pushing stops. The chain runs in one direction only, from motion to voltage, and it is zero without either: a stationary conductor, or one moving along the field rather than across it.

This is the motor effect turned around. C1 forced a current through a field for a force; C2 let a single charge move through a field for a force; C3 lets a whole conductor move through a field and reads a voltage out of the same force instead. Generators are built on exactly this, though the standard asks nothing about how the parts of one fit together.

This is the last lesson of the standard. From here the preparation is past papers, sat under timed conditions and marked against the schedule for the same year.
