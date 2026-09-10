# C2—Charges in magnetic fields

---

C1 found the force on a current that crosses a magnetic field. A current is many charges in a wire, all moving the same way, and the field pushes all of them at once. The same field pushes a single moving charge too, with no wire to carry it: an electron in a vacuum tube, an ion in the upper atmosphere, or a proton in an accelerator. This lesson finds the force on one charge alone.

The relationship is on the resource sheet as $F = Bqv$. It comes from $F = BIL$, with the motion of one charge in place of a whole current. The same right-hand rule gives the direction of the force, with one addition that a wire did not need: the sign of the charge. A charge with no other force on it does not travel in a straight line. It moves in a circle.

---

## The force on a moving charge

A current is the charge that flows past a point each second. A charge $q$ that passes in a time $t$ is a current $I = \dfrac{q}{t}$. One moving charge is a current on its own. The length of wire $L$ in $F = BIL$ becomes the distance the charge travels while it is in the field. A charge at speed $v$ travels a distance $L = vt$ in the time $t$. Substitute the current and the length into $F = BIL$. The time $t$ cancels, and the force on the single charge is $F = Bqv$.

```figure
caption: From a current to a single charge
steps:
  - math: F = BIL
    note: The force on a current that crosses a field. A current is moving charge, so one moving charge feels the same kind of force.
  - math: I = \dfrac{q}{t} \qquad L = vt
    note: A charge $q$ that passes in a time $t$ is a current $I$. In that time, at speed $v$, the charge travels a length $L$.
  - math: F = B \times \dfrac{q}{t} \times vt
    note: Substitute both into $F = BIL$.
  - math: F = Bqv
    note: The time $t$ cancels. The force on one moving charge depends only on the charge, the field, and its speed, not on how long the crossing takes.
```

The resource sheet prints $F = Bqv$. Here $B$ is the field strength in tesla, $q$ is the size of the charge in coulombs, and $v$ is the speed of the charge in metres per second. The relationship holds for a charge that crosses the field at right angles. A larger charge, a stronger field or a faster charge each give a larger force. The resource sheet gives the charge on the electron as $-1.60\times10^{-19}\ \text{C}$ and its mass as $9.11\times10^{-31}\ \text{kg}$. The size of the force uses the size of the charge, without its sign. The sign of the charge, positive or negative, gives only the direction of the force.

```figure
caption: The force on a moving charge
steps:
  - math: F = Bqv
    note: The relationship on the resource sheet.
  - math: F = 0.40 \times 1.60\times10^{-19} \times 5.0\times10^6
    note: Substitute the field strength in tesla, the size of the charge in coulombs, and its speed in metres per second.
  - math: F = 3.2\times10^{-13}\ \text{N}
```

This gives the size of the force on a charge crossing the field at right angles. It tells you nothing about which way the force points, or what happens when the crossing is not at right angles.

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

A magnetic field has a direction, from the north pole to the south pole outside a magnet. The force on a moving charge is at right angles to both the field and the velocity of the charge. The right-hand rule that gives the force on a current also gives the force on a charge, because a current is charge in motion. Hold the right hand flat. Point the fingers along the field. Point the thumb along the direction a positive charge moves. The force points straight out of the palm.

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

A negative charge feels a force of the same size, in the opposite direction. The hand is held in the same position: fingers along the field, thumb along the direction the charge moves. The force on the negative charge is then opposite to the direction the palm faces. The questions set the electron most often. Its velocity gives the direction of the thumb, as for a positive charge, and the force on it is the reverse of the direction the palm faces.

Every direction question in this module uses the same three steps. Point the fingers along the field. Point the thumb along the velocity of the charge. If the charge is negative, reverse the direction the palm gives.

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

$F = Bqv$ gives the force on a charge that crosses the field at right angles. This is the largest force the field can put on that charge at that speed, as it is for a current. A charge that moves along the field lines feels no magnetic force, however fast it travels. It never crosses the field. Only motion that crosses the field produces a force.

```figure
caption: Turning the charge's path through the field
steps:
  - math: F = 0.25 \times 1.60\times10^{-19} \times 3.0\times10^6 = 1.2\times10^{-13}\ \text{N}
    note: A charge crossing the field at right angles. The whole velocity crosses the field, so the force has its full size.
  - math: F = 0\ \text{N}
    note: The same charge moving along the field lines instead. No force at all, however fast it travels.
```

Between these two extremes the force takes every size in between. It is largest when the charge crosses the field at right angles, and falls to zero as the path turns toward the field lines. Every circular path in this module is for a charge that crosses the field at right angles, where the charge feels the full force.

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

The force $F = Bqv$ points where the palm faces. The palm can never face along the thumb, so the force is always at right angles to the velocity of the charge. A force at right angles to a velocity cannot make the charge faster or slower. It can only change the direction of the velocity. A charge that crosses a uniform field, with no other force on it, keeps the same speed and turns.

A force that stays the same size and always points toward one centre is a centripetal force. In mechanics, a centripetal force makes an object move in a circle at constant speed. The magnetic force on the charge has a constant size, because the speed and the field strength do not change. It always points at right angles to the velocity, toward one centre. The magnetic force is the only force on the charge, so it is the centripetal force, and the charge moves in a circle.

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

Two relationships give the size of the same force. $F = Bqv$ gives it from the field. $F_c = \dfrac{mv^2}{r}$ gives it from circular motion in mechanics, where $m$ is the mass of the charge and $r$ is the radius of the circle. The two are the same force, so they are equal, and the radius follows.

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

The resource sheet does not print $r = \dfrac{mv}{Bq}$. It comes from setting the magnetic force $F = Bqv$ equal to the centripetal force $F_c = \dfrac{mv^2}{r}$. Remember it, or derive it again from the two forces.

```figure
caption: The radius of an electron's path
steps:
  - math: r = \dfrac{mv}{Bq}
    note: An electron moves at $3.0\times10^6\ \text{m s}^{-1}$, at right angles to a field of $2.0\times10^{-3}\ \text{T}$.
  - math: r = \dfrac{9.11\times10^{-31} \times 3.0\times10^6}{2.0\times10^{-3} \times 1.60\times10^{-19}}
    note: Substitute the electron's mass and charge from the resource sheet, alongside its speed and the field strength.
  - math: r = 8.5\times10^{-3}\ \text{m}
```

The circle forms only when the charge crosses the field at right angles. That is the condition that gives $F = Bqv$ its full size. Every worked example and question in this module assumes it.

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
        note: The accelerating voltage gives the electron its kinetic energy, and so its speed. Find the speed first. The radius needs it.
      - math: E_k = \Delta E_p \quad\Rightarrow\quad \dfrac{1}{2}mv^2 = qV
      - math: v = \sqrt{\dfrac{2qV}{m}} = \sqrt{\dfrac{2 \times 1.60\times10^{-19} \times 250}{9.11\times10^{-31}}}
      - math: v = 9.4\times10^{6}\ \text{m s}^{-1}
      - math: r = \dfrac{mv}{Bq} = \dfrac{9.11\times10^{-31} \times 9.4\times10^6}{5.0\times10^{-3} \times 1.60\times10^{-19}}
        note: The speed found above goes into the radius relationship.
      - math: r = 1.1\times10^{-2}\ \text{m}
```

---

## Summary

A single moving charge feels the same kind of force as a whole current. The relationship is $F = Bqv$ in place of $F = BIL$. The same right-hand rule gives the direction: fingers along the field, thumb along the direction a positive charge moves, and the force out of the palm. The rule always gives the force on a positive charge. A negative charge feels the reverse.

The force is greatest when the charge crosses the field at right angles, and zero when it moves along the field lines, as for a current. The force is always at right angles to the velocity, so it cannot make the charge faster or slower. It can only turn the charge, and with no other force acting, the path is a circle. Setting $F = Bqv$ equal to $F_c = \dfrac{mv^2}{r}$ gives the radius of that circle, $r = \dfrac{mv}{Bq}$. This relationship is not on the resource sheet.

The next lesson reverses the arrangement. A conductor is moved across the field, and the same force on the charges inside it produces a voltage.
