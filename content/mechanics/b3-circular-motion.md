# B3—Circular motion

---

B1 found the size and direction of a net force from $F = ma$. B2 found the arrangements where that net force is zero. Circular motion is neither balanced nor a straight-line acceleration. An object that moves around a circle at a constant speed still has a net force on it. This lesson finds which way that force points, how big it is, and what happens when the real force cannot supply it. The size of the force still comes from $F = ma$.

---

## Constant speed, changing velocity

Velocity is a vector. It has a size, the speed, and a direction. An object that moves around a circle at a constant speed keeps the same speed, but its direction turns continuously to follow the curve. So the velocity is always changing. Acceleration is the rate at which velocity changes, $a = \dfrac{\Delta v}{\Delta t}$. A change in direction is a change in velocity, so it is an acceleration. Constant-speed circular motion is still accelerating, even though the speed never changes.

The acceleration points the same way as the change in velocity. To find that direction, compare the velocity at two instants a short time apart. The two velocities have the same size. They differ only because the direction has turned. Draw both from the same starting point. The vector from the tip of the earlier velocity to the tip of the later velocity is the change in velocity.

```figure
caption: Where the change in velocity points
steps:
  - graph:
      domain: [-1, 4]
      range: [-2, 3]
      segments:
        - from: [0, 0]
          to: [3, 1]
          arrow: true
          color: a
          label: v before
        - from: [0, 0]
          to: [3, -1]
          arrow: true
          color: b
          label: v after
    note: Two velocities of the same size, a short time apart on the circle. Only the direction has turned.
  - graph:
      domain: [-1, 4]
      range: [-2, 3]
      segments:
        - from: [0, 0]
          to: [3, 1]
          arrow: true
          color: a
          label: v before
        - from: [0, 0]
          to: [3, -1]
          arrow: true
          color: b
          label: v after
        - from: [3, 1]
          to: [3, -1]
          arrow: true
          color: c
          label: change in v
    note: The vector joining their tips is the change in velocity. It points toward the centre of the turn, not forward and not back along the path.
```

The change in velocity points toward the centre at every point on the circle, not only at the point drawn. So the acceleration of an object that moves at a constant speed around a circle always points toward the centre. Centripetal means centre-seeking. It is the word for an acceleration that points toward the centre. The word names a direction, not a new quantity. The centripetal acceleration is the same acceleration $a$ that $F = ma$ uses.

An acceleration needs a net force in the same direction, by $F = ma$. So a net force toward the centre acts on the object. This net force is called the centripetal force. The forces on a circling object are not balanced, even though its speed is constant. The equilibrium condition, zero net force, does not apply. A real force supplies the centripetal force: tension, friction, weight, or a support force. The centripetal force is never a new force added to these. The standard describes the whole topic this way: constant speed with one force only providing the centripetal force. A force diagram for circular motion has exactly one arrow toward the centre, labelled with the name of the real force. No arrow points away from the centre.

```figure
caption: One instant of a poi's swing
steps:
  - graph:
      domain: [-1, 4]
      range: [-1, 3]
      points:
        - at: [0, 0]
          label: centre
        - at: [3, 0]
          color: a
          label: poi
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
          label: tension
    note: The arrow toward the centre is the tension in the cord, a real force and not a new one. Nothing pulls the poi outward.
```

Usually one real force supplies the whole centripetal force. Sometimes two forces point toward the centre at the same instant. At the top of a loop on a fairground ride, both the weight and the seat's support force point down, toward the centre. The two forces add together to give the size the turn demands there. The diagram still has no arrow that is not a known force.

```practice
caption: naming and explaining
questions:
  - ask: A ball on a string is swung in a horizontal circle at a constant speed. State the direction of the ball's acceleration at the instant shown.
    grade: achieved
    working:
      - note: Toward the centre of the circle.
  - ask: A car corners on a flat, dry road at a constant speed. Name the force that supplies the centripetal force.
    grade: achieved
    working:
      - note: Friction, between the tyres and the road.
  - ask: A student draws the forces on a car cornering at a constant speed. One arrow toward the centre is labelled friction, and a second arrow toward the centre is labelled centripetal force. Explain what is wrong with the diagram.
    grade: achieved
    working:
      - note: Centripetal names the direction of the net force, toward the centre. It is not a force of its own.
      - note: Friction is the real force that supplies the centripetal force here, so the diagram should carry one arrow toward the centre, labelled friction, and no second arrow.
  - ask: A poi is swung in a horizontal circle at a constant speed. Explain why the poi is accelerating even though its speed does not change.
    grade: merit
    working:
      - note: Velocity is a vector, with a direction as well as a size.
      - note: The poi's direction keeps turning to follow the circle, even though its speed stays the same.
      - note: A changing velocity is an acceleration, so the poi is accelerating toward the centre of the circle, even at constant speed.
```

---

## The size of the force

The size of the centripetal acceleration depends on the speed $v$ and the radius $r$ of the circle. The resource sheet gives it as $a_c = \dfrac{v^2}{r}$. A higher speed or a tighter circle turns the velocity faster, so the acceleration is larger. The size of the net force comes from $F = ma$. Multiply the acceleration by the mass $m$: $F_c = \dfrac{mv^2}{r}$. A tighter circle or a higher speed demands a bigger force. A heavier object demands a bigger force too, because the mass is in $F = ma$.

```figure
caption: The size of the force, for a poi
steps:
  - math: a_c = \dfrac{v^2}{r}
    note: A poi of mass $0.20\ \text{kg}$ swings on a cord of radius $0.60\ \text{m}$ at a constant $3.0\ \text{m s}^{-1}$.
  - math: a_c = \dfrac{3.0^2}{0.60}
    note: Substitute before evaluating, so the numbers carry their meaning.
  - math: a_c = 15\ \text{m s}^{-2}
    note: Directed toward the centre of the swing, at every instant.
  - math: F_c = ma_c = 0.20 \times 15
    note: $F = ma$ turns the acceleration into the size of force the turn demands.
  - math: F_c = 3.0\ \text{N}
    note: The size the cord's tension has to supply.
```

```practice
caption: acceleration and force
questions:
  - ask: A poi moves at a constant $4.0\ \text{m s}^{-1}$ on a cord of radius $0.80\ \text{m}$. Calculate its centripetal acceleration.
    grade: achieved
    working:
      - math: a_c = \dfrac{v^2}{r} = \dfrac{4.0^2}{0.80}
      - math: a_c = 20\ \text{m s}^{-2}
  - ask: A poi of mass $0.25\ \text{kg}$ moves in a circle of radius $0.50\ \text{m}$. The tension in the cord is $18\ \text{N}$. Calculate the poi's speed.
    grade: merit
    working:
      - math: F_c = \dfrac{mv^2}{r}
      - math: 18 = \dfrac{0.25 \times v^2}{0.50}
        note: The unknown is inside the square, so isolate $v^2$ before taking the square root.
      - math: v^2 = \dfrac{18 \times 0.50}{0.25} = 36
      - math: v = 6.0\ \text{m s}^{-1}
```

---

## Speed from the geometry of the circle

A question does not always give the speed of a circling object directly. It may give the time for one revolution instead. In one revolution the object travels once around the circumference of the circle, a distance $d = 2\pi r$. Speed is distance divided by time, $v = \dfrac{d}{t}$. So the speed is the circumference divided by the time for one revolution, $v = \dfrac{2\pi r}{t}$.

```figure
caption: Speed from the time for one revolution
steps:
  - math: v = \dfrac{\Delta d}{\Delta t} \qquad d = 2\pi r
    note: The resource sheet's speed, with one lap covering the circumference of the circle.
  - math: v = \dfrac{2\pi r}{t}
    note: A playground roundabout has a radius of $1.5\ \text{m}$ and completes one revolution every $3.0\ \text{s}$.
  - math: v = \dfrac{2\pi \times 1.5}{3.0}
    note: Substitute before evaluating.
  - math: v = 3.1\ \text{m s}^{-1}
    note: Two significant figures, matching the data given.
```

```practice
caption: speed from a revolution
questions:
  - ask: A rider on a carnival ride stands $3.0\ \text{m}$ from the centre. The ride completes one revolution every $2.0\ \text{s}$. Calculate the rider's speed.
    grade: achieved
    working:
      - math: v = \dfrac{2\pi r}{t} = \dfrac{2\pi \times 3.0}{2.0}
      - math: v = 9.4\ \text{m s}^{-1}
  - ask: A $60\ \text{kg}$ rider is pressed against the wall of the same ride, radius $3.0\ \text{m}$, completing one revolution every $2.0\ \text{s}$. Calculate the size of the force the wall exerts on the rider.
    grade: merit
    working:
      - math: v = \dfrac{2\pi r}{t} = \dfrac{2\pi \times 3.0}{2.0} = 9.4\ \text{m s}^{-1}
        note: Find the speed first, from the revolution. The force needs it.
      - math: F_c = \dfrac{mv^2}{r} = \dfrac{60 \times 9.4^2}{3.0}
      - math: F_c = 1800\ \text{N}
```

---

## When the force runs out

The real force that supplies the centripetal force has a limit. A cord snaps if the tension is too large. Friction has a maximum size, and a tyre or a shoe slides if the turn needs more. When $F_c = \dfrac{mv^2}{r}$ demands more force than the real force can supply, the object cannot keep to that circle. $F = ma$ still holds. The smaller net force gives a smaller acceleration toward the centre. A smaller acceleration bends the path less tightly, so the object follows a curve of larger radius and drifts toward the outside of the turn. If the force is lost completely, the net force is zero. Then $F = ma$ gives zero acceleration, and the object keeps the velocity it had.

```figure
caption: The path once the force is lost
steps:
  - graph:
      domain: [-1, 4]
      range: [-1, 3]
      points:
        - at: [3, 0]
          color: a
          label: grip lost here
      segments:
        - from: [3, 0]
          to: [3, 2]
          arrow: true
          color: a
          label: path after
    note: With no net force, $F = ma$ gives zero acceleration. The object keeps the velocity it had, same speed and same direction, in a straight line tangent to the circle at the point it left.
```

```practice
caption: losing the force
questions:
  - ask: A car is cornering on a wet road when its tyres lose all grip. State the shape of the car's path from that instant.
    grade: achieved
    working:
      - note: A straight line, tangent to the curve at the point the grip was lost.
  - ask: A motorcyclist rounds a corner at a constant speed. The road is wet, and the tyres can no longer supply the full friction force the corner demands, though they have not lost grip completely. Explain what happens to the motorcyclist's path.
    grade: merit
    working:
      - note: The net force toward the centre is now smaller than $F_c = \dfrac{mv^2}{r}$ requires for that radius.
      - note: A smaller net force bends the path less tightly than the corner does.
      - note: The motorcyclist drifts toward the outside of the corner, following a path of a larger radius than the road.
```

---

## Practice

```practice
questions:
  - ask: A winger, mass $60\ \text{kg}$, runs at a constant $5.0\ \text{m s}^{-1}$ around a curved path of radius $10\ \text{m}$ to avoid a tackle. Calculate the size of the centripetal force acting on the winger.
    grade: achieved
    from: "2023"
    working:
      - math: F_c = \dfrac{mv^2}{r} = \dfrac{60 \times 5.0^2}{10}
      - math: F_c = 150\ \text{N}
  - ask: At the highest point of a loop on a fairground ride, name the two forces that combine to supply the centripetal force.
    grade: achieved
    working:
      - note: Weight and the seat's support force, both pointing down, toward the centre of the loop at that point.
  - ask: A dog, mass $5.0\ \text{kg}$, chases a ball, running in a circle at a constant $2.0\ \text{m s}^{-1}$. Friction between its paws and the grass supplies a centripetal force of $10\ \text{N}$. Calculate the radius of the dog's circular path.
    grade: merit
    from: "2024"
    working:
      - math: F_c = \dfrac{mv^2}{r}
      - math: 10 = \dfrac{5.0 \times 2.0^2}{r}
        note: The unknown this time is the radius, so the rearrangement moves $r$ out of the denominator.
      - math: r = \dfrac{5.0 \times 2.0^2}{10}
      - math: r = 2.0\ \text{m}
  - ask: A jet boat spins in a tight circle on a lake, radius $8.0\ \text{m}$, completing one full turn in $4.0\ \text{s}$. The boat and its passengers together have a mass of $800\ \text{kg}$. Calculate the size of the force needed to hold the boat in its turn.
    grade: merit
    working:
      - math: v = \dfrac{2\pi r}{t} = \dfrac{2\pi \times 8.0}{4.0} = 12.57\ \text{m s}^{-1}
        note: Find the speed from the geometry of the turn first. Keep an extra digit, because the speed is about to be squared.
      - math: F_c = \dfrac{mv^2}{r} = \dfrac{800 \times 12.57^2}{8.0}
      - math: F_c = 1.6 \times 10^4\ \text{N}
  - ask: A speed advisory sign gives a lower recommended speed for a tight bend than for a gentle one on the same road surface. Use $F_c = \dfrac{mv^2}{r}$ to explain why.
    grade: merit
    working:
      - note: The maximum force the road's friction can supply does not depend on the bend's radius, so the biggest $F_c$ available is the same on every bend.
      - note: Rearranged for speed, $v = \sqrt{\dfrac{F_c r}{m}}$. For the same $F_c$, a smaller radius $r$ gives a smaller $v$.
      - note: A tighter bend therefore has a lower safe speed for the same grip, so its advisory sign reads lower.
  - ask: A ute, mass $1400\ \text{kg}$, corners on a gravel road of radius $25\ \text{m}$ at $12\ \text{m s}^{-1}$. The loose gravel can supply a maximum friction force of $6000\ \text{N}$ before the tyres lose grip. Determine whether the ute completes the corner without skidding.
    grade: excellence
    working:
      - math: F_c = \dfrac{mv^2}{r} = \dfrac{1400 \times 12^2}{25}
        note: Find the force the corner demands, then compare it with what the gravel can supply.
      - math: F_c = 8100\ \text{N}
      - note: The required force, $8100\ \text{N}$, is greater than the $6000\ \text{N}$ the gravel can supply.
      - note: Friction cannot reach the size this corner demands, so the ute cannot bend its path as tightly as the road. It drifts wide and skids toward the outside of the corner.
  - ask: A parent swings their child around by the hands, in a horizontal circle at a constant speed. Explain how it is possible for the child to be moving at a constant speed and yet be accelerating, and name the force that supplies the centripetal force.
    grade: excellence
    from: "2025"
    working:
      - note: Velocity is a vector, with a direction as well as a size.
      - note: The child's direction keeps turning to follow the circle, so the velocity keeps changing even though its size, the speed, does not.
      - note: A changing velocity is an acceleration, directed toward the centre of the circle. The child is accelerating despite the constant speed.
      - note: The parent's grip supplies the force, as tension through the arms, pulling the child's hands toward the centre.
  - ask: A rugby player runs in a circle at a constant speed on firm ground, then reaches a patch of slippery mud. Name the force that supplies the centripetal force on the player, then describe and explain the effect the mud has on the player's path.
    grade: excellence
    from: "2023"
    working:
      - note: Friction, between the player's boots and the ground, supplies the centripetal force toward the centre of the circle.
      - note: On the mud, the maximum friction the ground can supply is smaller.
      - math: F_c = \dfrac{mv^2}{r}
        note: The circle at the same speed still demands this much force toward the centre. The mud cannot supply it.
      - note: A net force smaller than the turn demands bends the path less tightly, so the player drifts toward the outside of the circle, on a path of larger radius. If the friction is lost completely, the net force is zero and the player continues in a straight line, tangent to the circle.
```

---

## Summary

Circular motion at a constant speed is still accelerating, because the direction of the velocity keeps turning even though its size does not. That acceleration points toward the centre of the circle, with size $a_c = \dfrac{v^2}{r}$. By $F = ma$, the net force points toward the centre too, with size $F_c = \dfrac{mv^2}{r}$. Centripetal names the direction of the net force, not a force of its own. The real force that supplies it is always a known one: tension, friction, weight, or a support force. A diagram never carries an extra arrow for it. Where that real force cannot reach the size the turn demands, the object drifts wide of the curve. If the force is lost completely, the object leaves the curve in a straight line tangent to the point it left.

The next lesson, B4, introduces a force that has not appeared yet: the push or pull of a spring. Its size depends on how far the spring is stretched or compressed.
