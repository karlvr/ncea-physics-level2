# C3—Electromagnetic induction

---

The motor effect lesson, C1, found the force on a current in a magnetic field, $F = BIL$. The next lesson, C2, found the same force on a single moving charge, $F = Bqv$. This lesson reverses the arrangement. Instead of a magnetic force making something move, a conductor is moved across a magnetic field. The same force then produces a voltage instead of a push.

A conductor moved across a field carries its own free charges with it. The force on those charges builds up a voltage between the two ends of the conductor, $V = BvL$. This is the last relationship the standard asks for.

---

## The moving rod

A metal rod contains free electrons. When the rod is pushed across a magnetic field, the electrons move with it, at the velocity $v$ of the rod. Each electron is now a charge moving through a magnetic field, so each one feels a force $F = Bqv$. The direction comes from the right-hand rule. Point the fingers along the field $B$ and the thumb along the direction a positive charge moves. The force pushes out of the palm. The electron is negative, so the force on it points the opposite way.

A conductor that moves across a magnetic field this way is said to cut the field. The phrase names nothing new. It means that the motion of the conductor carries its free charges across the field lines. The examiner uses this phrase, so know it on sight.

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

The force acts on every free electron in the rod at once, and pushes them all the same way along its length. The electrons collect at one end and leave the other end short of electrons. The rod now has a negative end and a positive end. This is a separation of charge, the same as the separation between two charged plates. Nothing placed the charge there directly. The magnetic field separated it, by pushing on charge that was already moving.

In an isolated rod, charge separates until a balance is reached, and then nothing more happens. In the standard's diagrams the rod slides along two rails that complete a circuit. Then the rod behaves like a battery. It pushes electrons around the circuit for as long as it moves, and stops pushing the moment it stops.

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

Charge does not separate forever. As electrons collect at one end, that end becomes negative and the other end becomes positive. A voltage $V$ now exists between the two ends, across the length $L$ of the rod. Any separation of charge sets up an electric field between the charges, with strength $E = \dfrac{V}{d}$, the same as the field between two charged plates. Here the distance $d$ is the length $L$ of the rod. This electric field pushes on each electron with a force $F = Eq$. The push points back toward the positive end, against the magnetic force that moved the earlier electrons. Each electron that moves makes the voltage larger, so the electric force grows. When the electric force equals the magnetic force, no more charge moves.

```figure
caption: From force to voltage
steps:
  - math: F = Bqv
    note: The magnetic force on a free electron carried through the field at the rod's velocity $v$. The force on a moving charge, applied to a charge inside a moving conductor.
  - math: Eq = Bqv
    note: As charge separates, the two ends of the rod set up an electric field along it. That field pushes back on the next charge with the electric force $F = Eq$. Charge keeps moving until the two forces balance.
  - math: E = Bv
    note: The charge $q$ cancels from both sides. The balance point depends only on the field and the speed, not on how much charge moved to reach it.
  - math: V = BvL
    note: The field strength $E = \dfrac{V}{d}$ becomes $E = \dfrac{V}{L}$ here, with the length of the rod in place of the plate separation. Rearranged, this is the voltage induced across the rod.
```

The induced voltage $V = BvL$ is directly proportional to the field strength $B$, the speed $v$ of the rod, and the length $L$ of the rod in the field. Double any one of the three and the voltage doubles. Nothing in the derivation was new. It combined the magnetic force on a moving charge, $F = Bqv$, with the electric field between separated charges, $E = \dfrac{V}{d}$.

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

The induced voltage is zero in two cases, and both come from $F = Bqv$. A rod at rest has $v = 0$, so no force acts on any charge, and no charge separates. A stationary conductor has no induced voltage, however strong the field around it. A moving rod also induces no voltage if it moves along the field. The force on a moving charge, $F = Bqv$, is zero whenever $v$ and $B$ point along the same line. This is the same condition that gives zero force on a current along the field. A rod that slides along the field lines, instead of across them, carries its charges along the field. The charges do not cross any field lines, so no force acts on them.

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

The voltage is greatest when the rod moves at right angles to the field. This is the same geometry that gives the greatest force on a current, and on a moving charge. For that reason every rod-and-rails question draws the rod crossing the field, not moving along it. The 2025 report names it as one mark of the stronger candidates: "knew that for a generator, the wire had to move at 90 degrees to the field."

```figure
caption: Three relationships, one geometry
steps:
  - math: F = BIL \qquad F = Bqv \qquad V = BvL
    note: A current, a single charge, and a whole conductor. Three things moving through the same field at right angles to it, and three different results, a force on the current, a force on the charge, and a voltage across the conductor.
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
      - note: The force on a moving charge, $F = Bqv$, is zero whenever $v$ and $B$ are parallel. This is the same condition that gives zero force on a current along the field.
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
      - note: Each electron is now a charge moving through the magnetic field, so it feels a force, $F = Bqv$. Every electron feels the force in the same direction.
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
        note: The rod is now a current-carrying conductor in the field, so it feels the force on a current in a magnetic field. The force opposes the rod's motion.
      - math: F_{applied} = 5.0\times10^{-4}\ \text{N}
        note: Constant speed means balanced forces, so the applied force must equal the force opposing the rod.
  - ask: A metal rod rests across two horizontal rails that are joined by a resistor, forming a complete circuit, all inside a uniform magnetic field. The rod is given a push and rolls freely along the rails. Use physics principles to explain why the rod gradually slows down.
    grade: excellence
    from: "2023"
    working:
      - note: The moving rod induces a voltage across itself, as $V = BvL$ describes.
      - note: Because the circuit is complete, this voltage drives a current around it, through the rod and the resistor.
      - note: The rod is now a current-carrying conductor in the magnetic field, so it feels a force, $F = BIL$.
      - note: By the right-hand rule, this force acts opposite to the rod's own motion.
      - note: An opposing force means the rod decelerates. As it slows, the induced voltage, the current and the opposing force all shrink, so the rod loses speed gradually until it comes to rest.
```

---

## Summary

A conductor moving across a magnetic field carries its own free charges through that field. The magnetic force $F = Bqv$ pushes the charges along the length of the conductor. The separated charge builds a voltage, and the voltage grows until it reaches $V = BvL$. Then the electric force on each charge balances the magnetic force, and no more charge moves. Motion causes the voltage. The voltage is zero for a stationary conductor, and for a conductor moving along the field instead of across it.

This is the motor effect in reverse. In C1, a current in a magnetic field feels a force. In C2, a single charge moving through a magnetic field feels the same force. In this lesson, a whole conductor moves through a magnetic field, and the same force produces a voltage. Generators are built on this. The standard asks nothing about how the parts of a generator fit together.

This is the last lesson of the standard. From here the preparation is past papers, sat under timed conditions and marked against the schedule for the same year.
