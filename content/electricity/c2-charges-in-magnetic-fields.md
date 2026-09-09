# C2—Charges in magnetic fields

---

C1 read a force out of a whole current crossing a magnetic field—many charges, sharing a wire, all pushed the same way at once. A current is nothing but charge in motion, so the same field pushes a single moving charge too, with no wire needed to carry it: an electron in a vacuum tube, an ion in the upper atmosphere, a proton in an accelerator. This lesson finds the force on that one charge alone.

The relationship comes straight from C1's own force, not learned fresh: the resource sheet's $F = Bqv$ is $F = BIL$ with a single charge's own motion standing in for a whole current. The same right-hand rule gives its direction, with one addition C1 never needed—the charge's own sign. And a charge left free under this force, with nothing else acting on it, does not travel in a straight line.

---

## The force on a moving charge

A current is charge flowing past a point, $I = \dfrac{q}{t}$, Module B's own definition. Inside a magnetic field, the length of wire that matters is only the length a charge actually crosses while it is in the field—the distance covered during that crossing, $L = vt$ for a charge travelling at speed $v$. Substituting both into $F = BIL$ turns a relationship about a whole wire into one about a single charge crossing the field alone.

```figure
caption: From a current to a single charge
steps:
  - math: F = BIL
    note: The force on a current crossing a field, from C1—one moving charge is the same thing, viewed close up.
  - math: I = \dfrac{q}{t} \qquad L = vt
    note: The charge stands in for the current, taking time $t$ to cross the length it travels at speed $v$.
  - math: F = B \times \dfrac{q}{t} \times vt
    note: Substitute both into $F = BIL$.
  - math: F = Bqv
    note: The time $t$ cancels—the force on one moving charge depends only on the charge, the field, and its speed, not on how long the crossing takes.
```

$F = Bqv$ is the resource sheet's own form: $B$ the field strength in tesla, $q$ the size of the charge in coulombs, and $v$ its speed in metres per second, for a charge crossing the field at right angles. The resource sheet gives the electron's charge as $-1.60\times10^{-19}\ \text{C}$ and its mass as $9.11\times10^{-31}\ \text{kg}$; the size of the force uses the charge's magnitude, and the sign is carried instead by the direction rule.

```figure
caption: The force on a moving charge
steps:
  - math: F = Bqv
    note: The relationship on the resource sheet.
  - math: F = 0.40 \times 1.60\times10^{-19} \times 5.0\times10^6
    note: Substitute the field strength in tesla, the size of the charge in coulombs, and its speed in metres per second.
  - math: F = 3.2\times10^{-13}\ \text{N}
```

This gives the size of the force on a charge crossing the field at right angles. It says nothing yet about which way the force points, or what happens once the crossing is not square.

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

A magnetic field has a direction, and the force it puts on a moving charge follows the same rule C1 used for a current, because a current is only ever charge already moving. Point the fingers of the right hand along the field, the thumb along the direction a positive charge moves, and the force pushes flat out of the palm.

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
    note: A positive charge moves east through a field that points south, viewed from above. Point the fingers south, along the field, the thumb east, along the charge's velocity—the palm faces down, so the force pushes the charge into the page.
```

A negative charge feels the same size of force, from the same construction of the hand—but reversed. Fingers along the field, thumb along the direction the charge itself is moving, exactly as before; the actual push on a negative charge is the opposite way to what the palm shows. The electron is the charge the questions set most often: its own velocity stands in for the thumb exactly as a positive charge's would, and the force it feels is the reverse of the rule's answer.

Every direction question in this module reduces to the same construction: fingers on the field, thumb on the charge's own velocity, and—for a negative charge only—a final reversal of the answer.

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
      - note: The palm then faces out of the page—the force points toward the reader.
  - ask: The same charge, but an electron rather than a positive charge, follows the same path shown above. State the direction of the force on it now.
    grade: merit
    working:
      - note: The construction of the hand is unchanged—fingers west, thumb north, palm facing out of the page.
      - note: The charge is negative, so the actual force is reversed—into the page, away from the reader.
  - ask: A charged particle moves directly to the right through a magnetic field that points into the page. The particle feels a force vertically upward, in the plane of the page. State whether the particle is positively or negatively charged.
    grade: merit
    working:
      - note: Point the fingers into the page, along the field, and the thumb to the right, along the particle's velocity—the palm faces upward, matching the observed force.
      - note: The rule gives the correct direction with no reversal needed, so the particle carries a positive charge.
```

---

## Maximum and zero force

$F = Bqv$ holds for a charge crossing the field at right angles—the strongest arrangement, exactly as C1 found for a current. A charge moving along the field lines instead of across them feels no magnetic force at all, however fast it travels: it never crosses the field, and only motion that crosses a field can feel a push from it.

```figure
caption: Turning the charge's path through the field
steps:
  - math: F = 0.25 \times 1.60\times10^{-19} \times 3.0\times10^6 = 1.2\times10^{-13}\ \text{N}
    note: A charge crossing the field at right angles—the full speed feels the push.
  - math: F = 0\ \text{N}
    note: The same charge moving along the field lines instead. No force at all, however fast it travels.
```

Between these two extremes the force takes every intermediate size, largest when the charge crosses at right angles and shrinking to nothing as its path turns toward the field lines. Every circular path in this module crosses the field at right angles for exactly this reason—only there does the charge feel the full force the field can give.

```practice
caption: maximum and zero
questions:
  - ask: A charged particle, carrying $1.6\times10^{-19}\ \text{C}$, moves at $3.0\times10^6\ \text{m s}^{-1}$, crossing a magnetic field of $0.25\ \text{T}$ at right angles. Calculate the force on the particle, and state whether this is the largest or smallest possible force for this speed and field.
    grade: achieved
    working:
      - math: F = Bqv = 0.25 \times 1.60\times10^{-19} \times 3.0\times10^6
      - math: F = 1.2\times10^{-13}\ \text{N}
      - note: The largest possible force, since the particle crosses the field at right angles.
  - ask: The particle above is turned until it moves parallel to the field instead. State the size of the force now, and explain why it changes.
    grade: merit
    working:
      - math: F = 0\ \text{N}
      - note: The particle's velocity now runs along the field instead of across it.
      - note: Only the part of a velocity that crosses a field can produce a force from it, so a charge moving parallel to the field feels none at all.
```

---

## The circular path

The force $F = Bqv$ points wherever the right-hand rule's palm faces, and that direction is always perpendicular to the charge's own velocity—whatever angle the velocity makes with the field, the fingers-and-thumb construction can never point the palm along the thumb itself. A force perpendicular to a velocity cannot add speed to it or take speed away: it can only turn it. A charge crossing a uniform field at a constant speed, with nothing else acting on it, keeps that same speed forever, turning without ever slowing down or speeding up.

Mechanics has one name for a net force that stays the same size and always points at one centre—centripetal—and the path it produces is a circle. The magnetic force is the only force acting on an isolated charge in a field, so it alone supplies that centripetal force: one force, read by two different relationships at once.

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

Two relationships now describe the same force: $F = Bqv$ from the field, and $F_c = \dfrac{mv^2}{r}$ from mechanics' own account of circular motion, where $m$ is the mass of the charge. Setting them equal connects this module to mechanics directly.

```figure
caption: From force to radius
steps:
  - math: F = Bqv
    note: The magnetic force, providing the centripetal force for the charge's circular path.
  - math: F_c = \dfrac{mv^2}{r}
    note: Mechanics' own expression for the size of a centripetal force.
  - math: Bqv = \dfrac{mv^2}{r}
    note: One force, described two ways—the magnetic force is the only force acting, so the two expressions are equal.
  - math: Bq = \dfrac{mv}{r}
    note: One factor of $v$ cancels from both sides.
  - math: r = \dfrac{mv}{Bq}
    note: Rearranged for the radius—a faster or heavier charge traces a wider circle; a stronger field or a bigger charge pulls it into a tighter one.
```

$r = \dfrac{mv}{Bq}$ appears on no resource sheet—it exists only where C2's force and mechanics' centripetal force meet.

```figure
caption: The radius of an electron's path
steps:
  - math: r = \dfrac{mv}{Bq}
    note: An electron moves at $3.0\times10^6\ \text{m s}^{-1}$, at right angles to a field of $2.0\times10^{-3}\ \text{T}$.
  - math: r = \dfrac{9.11\times10^{-31} \times 3.0\times10^6}{2.0\times10^{-3} \times 1.60\times10^{-19}}
    note: Substitute the electron's mass and charge from the resource sheet, alongside its speed and the field strength.
  - math: r = 8.5\times10^{-3}\ \text{m}
```

The circle only forms where the charge crosses the field at right angles, the one condition that gives $F = Bqv$ its full size—the same condition every worked example and question in this module assumes.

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
      - note: Point the fingers east, along the field, and the thumb north, along the particle's velocity—the palm faces into the page.
      - note: The particle is negatively charged, so the actual force is reversed—out of the page, toward the reader.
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
      - note: A force perpendicular to a velocity cannot add to it or take away from it along its own direction, so it can only change the charge's direction.
      - note: With no force acting along the direction of travel, the charge's speed stays the same throughout its path.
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
        note: The accelerating voltage first gives the electron its speed—A2's electron gun—and that speed has to be found before the radius can be.
      - math: E_k = \Delta E_p \quad\Rightarrow\quad \dfrac{1}{2}mv^2 = qV
      - math: v = \sqrt{\dfrac{2qV}{m}} = \sqrt{\dfrac{2 \times 1.60\times10^{-19} \times 250}{9.11\times10^{-31}}}
      - math: v = 9.4\times10^{6}\ \text{m s}^{-1}
      - math: r = \dfrac{mv}{Bq} = \dfrac{9.11\times10^{-31} \times 9.4\times10^6}{5.0\times10^{-3} \times 1.60\times10^{-19}}
        note: The speed just found becomes the input to the radius relationship.
      - math: r = 1.1\times10^{-2}\ \text{m}
```

---

## Summary

A single moving charge feels the same force a whole current does, $F = Bqv$ in place of $F = BIL$, from the same right-hand rule—fingers along the field, thumb along the direction a positive charge moves, palm giving the force. A negative charge feels that same construction's answer reversed: the rule always gives a positive charge's force first.

The force is greatest when the charge crosses the field at right angles and disappears when it moves along the field lines, exactly as C1 found for a current. Crossing at right angles, and free of any other force, the charge cannot be sped up or slowed by a force that is always perpendicular to its own velocity—only turned, into the circular path mechanics already described. Meeting $F = Bqv$ with $F_c = \dfrac{mv^2}{r}$ gives that circle's radius, $r = \dfrac{mv}{Bq}$, the one relationship in this module built from two others rather than handed whole.

The next lesson turns the geometry around: instead of a charge free to move on its own, it puts the charge inside a conductor that is itself carried across the field, and reads a new quantity out of the same force.
