# C2—Charges in magnetic fields

---

C1 found the force on a whole current crossing a magnetic field: many charges in a wire, all pushed the same way at once. A current is charge in motion, so the same field pushes a single moving charge too, with no wire to carry it. An electron in a vacuum tube, an ion in the upper atmosphere, or a proton in an accelerator. This lesson finds the force on one charge alone.

The relationship comes from C1's force. The resource sheet's $F = Bqv$ is $F = BIL$ with a single charge's motion in place of a whole current. The same right-hand rule gives its direction, with one addition C1 did not need: the sign of the charge. A charge free under this force, with nothing else acting on it, does not travel in a straight line.

---

## The force on a moving charge

A current is charge flowing past a point, $I = \dfrac{q}{t}$, Module B's definition. Inside a magnetic field, the length that matters is the distance a charge covers while it is in the field, $L = vt$ for a charge at speed $v$. Substitute both into $F = BIL$. A relationship about a whole wire becomes one about a single charge crossing the field.

```figure
caption: From a current to a single charge
steps:
  - math: F = BIL
    note: The force on a current crossing a field, from C1. One moving charge is the same thing, seen close up.
  - math: I = \dfrac{q}{t} \qquad L = vt
    note: The charge takes the place of the current. It takes time $t$ to cross the length it travels at speed $v$.
  - math: F = B \times \dfrac{q}{t} \times vt
    note: Substitute both into $F = BIL$.
  - math: F = Bqv
    note: The time $t$ cancels. The force on one moving charge depends only on the charge, the field, and its speed, not on how long the crossing takes.
```

$F = Bqv$ is the resource sheet's form: $B$ the field strength in tesla, $q$ the size of the charge in coulombs, and $v$ its speed in metres per second, for a charge crossing the field at right angles. The resource sheet gives the electron's charge as $-1.60\times10^{-19}\ \text{C}$ and its mass as $9.11\times10^{-31}\ \text{kg}$. The size of the force uses the magnitude of the charge. The direction rule carries the sign.

```figure
caption: The force on a moving charge
steps:
  - math: F = Bqv
    note: The relationship on the resource sheet.
  - math: F = 0.40 \times 1.60\times10^{-19} \times 5.0\times10^6
    note: Substitute the field strength in tesla, the size of the charge in coulombs, and its speed in metres per second.
  - math: F = 3.2\times10^{-13}\ \text{N}
```

This gives the size of the force on a charge crossing the field at right angles. It says nothing about which way the force points, or what happens when the crossing is not at right angles.

```practice
caption: the size of the force
questions:
  - ask: An electron moves at $2.0\times10^6\ \text{m s}^{-1}$ across a magnetic field of strength $0.30\ \text{T}$, at right angles to it. Calculate the size of the force on the electron.
    grade: achieved
    working:
      - math: F = Bqv
      - math: F = 0.30 \times 1.60\times10^{-19} \times 2.0\times10^6
      - math: F = 9.6\times10^{-14}\ \text{N}
  - ask: An electron moves at $5.0\times10^6\ \text{m s}^{-1}$ across a magnetic field of strength $0.20\ \text{T}$, at right angles to it. Calculate the size of the force on the electron.
    grade: achieved
    working:
      - math: F = Bqv
      - math: F = 0.20 \times 1.60\times10^{-19} \times 5.0\times10^6
      - math: F = 1.6\times10^{-13}\ \text{N}
  - ask: An electron crosses a magnetic field of strength $0.30\ \text{T}$ at right angles, and feels a force of $4.8\times10^{-14}\ \text{N}$. Calculate the speed of the electron.
    grade: merit
    working:
      - math: F = Bqv \quad\Rightarrow\quad v = \dfrac{F}{Bq}
        note: Rearrange before substituting, rather than substituting into the original form and rearranging after.
      - math: v = \dfrac{4.8\times10^{-14}}{0.30 \times 1.60\times10^{-19}}
      - math: v = 1.0\times10^{6}\ \text{m s}^{-1}
  - ask: An ion carrying a charge of $3.2\times10^{-19}\ \text{C}$ moves at $1.5\times10^5\ \text{m s}^{-1}$ across a magnetic field, at right angles to it, and feels a force of $2.4\times10^{-14}\ \text{N}$. Calculate the strength of the field.
    grade: merit
    working:
      - math: F = Bqv \quad\Rightarrow\quad B = \dfrac{F}{qv}
      - math: B = \dfrac{2.4\times10^{-14}}{3.2\times10^{-19} \times 1.5\times10^5}
      - math: B = 0.50\ \text{T}
```

---

## Direction: the right-hand rule

A magnetic field has a direction. The force it puts on a moving charge follows the rule C1 used for a current, because a current is charge in motion. Point the fingers of the right hand along the field and the thumb along the direction a positive charge moves. The force pushes flat out of the palm.

```figure
caption: The right-hand rule, applied to a moving charge
steps:
  - graph:
      domain: [-0.5, 3.5]
      range: [-0.5, 3.5]
      segments:
        - from: [1.5, 3]
          to: [1.5, 0]
          arrow: true
          label: field
          color: a
        - from: [0, 1.5]
          to: [3, 1.5]
          arrow: true
          label: velocity
          color: b
      xlabel: east
      ylabel: north
    note: A positive charge moves east through a field that points south, viewed from above. Point the fingers south, along the field, and the thumb east, along the charge's velocity. The palm faces down, so the force pushes the charge into the page.
```

A negative charge feels the same size of force, from the same position of the hand, but reversed. Fingers along the field, thumb along the direction the charge moves, as before. The push on a negative charge is opposite to what the palm shows. The electron is the charge the questions set most often. Its velocity gives the thumb, as a positive charge's would, and the force it feels is the reverse of the rule's answer.

Every direction question in this module reduces to the same steps. Fingers on the field. Thumb on the charge's velocity. For a negative charge only, reverse the answer.

```practice
caption: direction
questions:
  - ask: The diagram shows a positive charge's velocity and the magnetic field it crosses, viewed from above. State the direction of the force on the charge.
    graph:
      domain: [-0.5, 3.5]
      range: [-0.5, 3.5]
      segments:
        - from: [3, 1.5]
          to: [0, 1.5]
          arrow: true
          label: field
          color: a
        - from: [1.5, 0]
          to: [1.5, 3]
          arrow: true
          label: velocity
          color: b
      xlabel: east
      ylabel: north
    grade: achieved
    working:
      - note: Point the fingers west, along the field.
      - note: Point the thumb north, along the charge's velocity.
      - note: The palm then faces out of the page. The force points toward the reader.
  - ask: The same charge, but an electron rather than a positive charge, follows the same path shown above. State the direction of the force on it now.
    grade: merit
    working:
      - note: The position of the hand is unchanged. Fingers west, thumb north, palm facing out of the page.
      - note: The charge is negative, so the force is reversed. It points into the page, away from the reader.
  - ask: A charged particle moves directly to the right through a magnetic field that points into the page. The particle feels a force vertically upward, in the plane of the page. State whether the particle is positively or negatively charged.
    grade: merit
    working:
      - note: Point the fingers into the page, along the field, and the thumb to the right, along the particle's velocity. The palm faces upward, which matches the observed force.
      - note: The rule gives the correct direction with no reversal needed, so the particle carries a positive charge.
```

---

## Maximum and zero force

$F = Bqv$ holds for a charge crossing the field at right angles, the strongest arrangement, as C1 found for a current. A charge moving along the field lines feels no magnetic force, however fast it travels. It never crosses the field, and only motion that crosses a field feels a push from it.

```figure
caption: Turning the charge's path through the field
steps:
  - math: F = 0.25 \times 1.60\times10^{-19} \times 3.0\times10^6 = 1.2\times10^{-13}\ \text{N}
    note: A charge crossing the field at right angles. The full speed feels the push.
  - math: F = 0\ \text{N}
    note: The same charge moving along the field lines instead. No force at all, however fast it travels.
```

Between these two extremes the force takes every intermediate size. It is largest when the charge crosses at right angles, and shrinks to zero as the path turns toward the field lines. Every circular path in this module crosses the field at right angles, because only there does the charge feel the full force.

```practice
caption: maximum and zero
questions:
  - ask: A charged particle, carrying $1.6\times10^{-19}\ \text{C}$, moves at $3.0\times10^6\ \text{m s}^{-1}$, crossing a magnetic field of $0.25\ \text{T}$ at right angles. Calculate the force on the particle, and state whether this is the largest or smallest possible force for this speed and field.
    grade: achieved
    working:
      - math: F = Bqv = 0.25 \times 1.60\times10^{-19} \times 3.0\times10^6
      - math: F = 1.2\times10^{-13}\ \text{N}
      - note: The largest possible force, because the particle crosses the field at right angles.
  - ask: The particle above is turned until it moves parallel to the field instead. State the size of the force now, and explain why it changes.
    grade: merit
    working:
      - math: F = 0\ \text{N}
      - note: The particle's velocity now runs along the field instead of across it.
      - note: Only the part of a velocity that crosses a field produces a force, so a charge moving parallel to the field feels none.
```

---

## The circular path

The force $F = Bqv$ points where the palm faces, and that direction is always perpendicular to the charge's velocity. Whatever angle the velocity makes with the field, the palm can never face along the thumb. A force perpendicular to a velocity cannot add speed or take speed away. It can only turn the velocity. A charge crossing a uniform field, with nothing else acting on it, keeps the same speed and turns without slowing down or speeding up.

Mechanics calls a net force that stays the same size and always points at one centre a centripetal force, and the path it produces is a circle. The magnetic force is the only force on an isolated charge in a field, so it alone supplies that centripetal force. One force, described by two relationships at once.

```figure
caption: One instant of a charge's circular path
steps:
  - graph:
      domain: [-1, 4]
      range: [-1, 3]
      points:
        - at: [0, 0]
          label: centre
        - at: [3, 0]
          color: a
          label: charge
      segments:
        - from: [3, 0]
          to: [0, 0]
          dashed: true
          label: r
        - from: [3, 0]
          to: [3, 2]
          arrow: true
          color: b
          label: v
        - from: [3, 0]
          to: [1, 0]
          arrow: true
          color: a
          label: F
    note: The magnetic force points toward the centre of the circle at every instant, always perpendicular to the velocity it is turning.
```

Two relationships describe the same force: $F = Bqv$ from the field, and $F_c = \dfrac{mv^2}{r}$ from circular motion in mechanics, where $m$ is the mass of the charge. Setting them equal connects this module to mechanics.

```figure
caption: From force to radius
steps:
  - math: F = Bqv
    note: The magnetic force, providing the centripetal force for the charge's circular path.
  - math: F_c = \dfrac{mv^2}{r}
    note: The expression from mechanics for the size of a centripetal force.
  - math: Bqv = \dfrac{mv^2}{r}
    note: One force, described two ways. The magnetic force is the only force acting, so the two expressions are equal.
  - math: Bq = \dfrac{mv}{r}
    note: One factor of $v$ cancels from both sides.
  - math: r = \dfrac{mv}{Bq}
    note: Rearranged for the radius. A faster or heavier charge traces a wider circle. A stronger field or a bigger charge pulls it into a tighter one.
```

$r = \dfrac{mv}{Bq}$ is on no resource sheet. It exists only where C2's force meets the centripetal force from mechanics.

```figure
caption: The radius of an electron's path
steps:
  - math: r = \dfrac{mv}{Bq}
    note: An electron moves at $3.0\times10^6\ \text{m s}^{-1}$, at right angles to a field of $2.0\times10^{-3}\ \text{T}$.
  - math: r = \dfrac{9.11\times10^{-31} \times 3.0\times10^6}{2.0\times10^{-3} \times 1.60\times10^{-19}}
    note: Substitute the electron's mass and charge from the resource sheet, alongside its speed and the field strength.
  - math: r = 8.5\times10^{-3}\ \text{m}
```

The circle forms only where the charge crosses the field at right angles, the condition that gives $F = Bqv$ its full size. Every worked example and question in this module assumes it.

```practice
caption: the radius of the path
questions:
  - ask: An electron moves at $2.0\times10^6\ \text{m s}^{-1}$, at right angles to a magnetic field of strength $5.0\times10^{-4}\ \text{T}$. Calculate the radius of the electron's circular path.
    grade: achieved
    working:
      - math: r = \dfrac{mv}{Bq}
      - math: r = \dfrac{9.11\times10^{-31} \times 2.0\times10^6}{5.0\times10^{-4} \times 1.60\times10^{-19}}
      - math: r = 2.3\times10^{-2}\ \text{m}
  - ask: An electron follows a circular path of radius $1.0\times10^{-2}\ \text{m}$ in a magnetic field of strength $4.0\times10^{-4}\ \text{T}$. Calculate the speed of the electron.
    grade: merit
    working:
      - math: r = \dfrac{mv}{Bq} \quad\Rightarrow\quad v = \dfrac{rBq}{m}
      - math: v = \dfrac{1.0\times10^{-2} \times 4.0\times10^{-4} \times 1.60\times10^{-19}}{9.11\times10^{-31}}
      - math: v = 7.0\times10^{5}\ \text{m s}^{-1}
  - ask: An ion of mass $3.3\times10^{-27}\ \text{kg}$ and charge $1.6\times10^{-19}\ \text{C}$ moves at $2.4\times10^5\ \text{m s}^{-1}$ in a circular path of radius $0.25\ \text{m}$. Calculate the strength of the magnetic field.
    grade: merit
    working:
      - math: r = \dfrac{mv}{Bq} \quad\Rightarrow\quad B = \dfrac{mv}{rq}
      - math: B = \dfrac{3.3\times10^{-27} \times 2.4\times10^5}{0.25 \times 1.6\times10^{-19}}
      - math: B = 2.0\times10^{-2}\ \text{T}
```

---

## Practice

```practice
questions:
  - ask: A charged particle carrying $1.6\times10^{-19}\ \text{C}$ moves at $2.5\times10^6\ \text{m s}^{-1}$, crossing a magnetic field of $0.40\ \text{T}$ at right angles. Calculate the force on the particle.
    grade: achieved
    working:
      - math: F = Bqv
      - math: F = 0.40 \times 1.60\times10^{-19} \times 2.5\times10^6
      - math: F = 1.6\times10^{-13}\ \text{N}
  - ask: An electron and a proton move at the same speed through the same magnetic field, both at right angles to it. Compare the size of the force on each, and state how the directions of the two forces compare.
    grade: achieved
    working:
      - math: F = Bqv
        note: The electron and the proton carry charges of the same size, $1.60\times10^{-19}\ \text{C}$, so the force has the same size on each.
      - note: The charges have opposite signs, so the forces point in opposite directions.
  - ask: The diagram shows the velocity of a negatively charged particle and the magnetic field it crosses, viewed from above. State the direction of the force on the particle.
    graph:
      domain: [-0.5, 3.5]
      range: [-0.5, 3.5]
      segments:
        - from: [0, 1.5]
          to: [3, 1.5]
          arrow: true
          label: field
          color: a
        - from: [1.5, 0]
          to: [1.5, 3]
          arrow: true
          label: velocity
          color: b
      xlabel: east
      ylabel: north
    grade: achieved
    working:
      - note: Point the fingers east, along the field, and the thumb north, along the particle's velocity. The palm faces into the page.
      - note: The particle is negatively charged, so the force is reversed. It points out of the page, toward the reader.
  - ask: A proton, carrying a charge of $1.6\times10^{-19}\ \text{C}$, moves at $6.0\times10^5\ \text{m s}^{-1}$ across a magnetic field at right angles, and feels a force of $1.9\times10^{-14}\ \text{N}$. Calculate the strength of the field.
    grade: merit
    working:
      - math: F = Bqv \quad\Rightarrow\quad B = \dfrac{F}{qv}
      - math: B = \dfrac{1.9\times10^{-14}}{1.6\times10^{-19} \times 6.0\times10^5}
      - math: B = 0.20\ \text{T}
  - ask: A charged particle, carrying $3.2\times10^{-19}\ \text{C}$, moves at $5.0\times10^5\ \text{m s}^{-1}$ in a circular path of radius $0.50\ \text{m}$, inside a magnetic field of $0.020\ \text{T}$. Calculate the mass of the particle.
    grade: merit
    working:
      - math: r = \dfrac{mv}{Bq} \quad\Rightarrow\quad m = \dfrac{rBq}{v}
      - math: m = \dfrac{0.50 \times 0.020 \times 3.2\times10^{-19}}{5.0\times10^5}
      - math: m = 6.4\times10^{-27}\ \text{kg}
  - ask: A charge moves through a uniform magnetic field, leaving it at the same speed it entered with, even though a force acts on it throughout. Use physics principles to explain why the charge's speed never changes.
    grade: merit
    working:
      - note: The magnetic force on a moving charge, $F = Bqv$, is always perpendicular to the charge's own velocity, from the right-hand rule.
      - note: A force perpendicular to a velocity cannot add to it or take from it along its own direction, so it can only change the charge's direction.
      - note: With no force acting along the direction of travel, the charge's speed stays the same throughout its path.
  - ask: Explain why a charged particle moving at right angles through a uniform magnetic field follows a circular path.
    grade: merit
    working:
      - note: The magnetic force on the particle, $F = Bqv$, is always perpendicular to its velocity, from the right-hand rule. It turns the velocity without changing the speed.
      - note: The field is uniform and the speed is constant, so the force keeps the same size throughout, and always points toward one centre.
      - note: A force of constant size that always points toward a centre is a centripetal force, and the path it produces is a circle.
  - ask: Two charged particles enter the same magnetic field at right angles, with the same speed and the same mass, but particle X carries twice the charge of particle Y. Use $r = \dfrac{mv}{Bq}$ to explain which particle follows the tighter circular path.
    grade: merit
    working:
      - note: The mass $m$, speed $v$ and field strength $B$ are the same for both particles, so the radius depends only on the charge $q$ in the denominator.
      - note: A larger charge makes the fraction $\dfrac{mv}{Bq}$ smaller, so particle X, with twice the charge of particle Y, has half its radius.
      - note: Particle X therefore follows the tighter circular path.
  - ask: An electron, starting from rest, is accelerated through a voltage of $250\ \text{V}$ before entering a magnetic field of $5.0\times10^{-3}\ \text{T}$, at right angles to its motion. Calculate the radius of the electron's circular path in the field.
    grade: excellence
    working:
      - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad \Delta E_p = qV
        note: The accelerating voltage gives the electron its speed, as in A2's electron gun. Find that speed first. The radius needs it.
      - math: E_k = \Delta E_p \quad\Rightarrow\quad \dfrac{1}{2}mv^2 = qV
      - math: v = \sqrt{\dfrac{2qV}{m}} = \sqrt{\dfrac{2 \times 1.60\times10^{-19} \times 250}{9.11\times10^{-31}}}
      - math: v = 9.4\times10^{6}\ \text{m s}^{-1}
      - math: r = \dfrac{mv}{Bq} = \dfrac{9.11\times10^{-31} \times 9.4\times10^6}{5.0\times10^{-3} \times 1.60\times10^{-19}}
        note: The speed found above goes into the radius relationship.
      - math: r = 1.1\times10^{-2}\ \text{m}
```

---

## Summary

A single moving charge feels the same force a whole current does, $F = Bqv$ in place of $F = BIL$, from the same right-hand rule. Fingers along the field, thumb along the direction a positive charge moves, palm giving the force. A negative charge feels the reverse of that answer. The rule always gives a positive charge's force first.

The force is greatest when the charge crosses the field at right angles, and zero when it moves along the field lines, as C1 found for a current. A charge crossing at right angles, free of any other force, cannot be sped up or slowed by a force that is always perpendicular to its velocity. It can only be turned, into the circular path mechanics described. Setting $F = Bqv$ equal to $F_c = \dfrac{mv^2}{r}$ gives the radius of that circle, $r = \dfrac{mv}{Bq}$. This is the one relationship in this module built from two others.

The next lesson reverses the arrangement. It puts the charge inside a conductor that is carried across the field, and reads a new quantity from the same force.
