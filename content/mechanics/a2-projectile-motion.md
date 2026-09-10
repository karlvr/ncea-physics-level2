# A2—Projectile motion

---

A1 described motion along one straight line, and free fall as the case where the acceleration is $g$. A projectile is an object kicked, thrown or hit into the air, and then moving under gravity alone. It moves sideways and up or down at the same time. This lesson splits the launch velocity into a horizontal part and a vertical part, and applies the equations of motion to each part on its own. From those two motions it finds the time of flight, the range and the maximum height.

---

## Resolving a velocity into components

A projectile leaves the ground, a hand, or a bat with one launch speed $v_i$, at one angle $\theta$ above the horizontal. That single velocity acts sideways and upward at the same time. A component of a velocity is the part of the velocity that acts in one direction. The horizontal component is the part that acts sideways. The vertical component is the part that acts upward. To find the components, draw a right-angled triangle. The launch velocity $v_i$ is the hypotenuse, and $\theta$ is the angle between the hypotenuse and the horizontal side. The horizontal side is the horizontal component, and the vertical side is the vertical component. Cosine is the side next to the angle divided by the hypotenuse, so the horizontal component is $v_i\cos\theta$. Sine is the side opposite the angle divided by the hypotenuse, so the vertical component is $v_i\sin\theta$.

```figure
caption: Splitting a launch velocity into components
steps:
  - graph:
      domain: [0, 5]
      range: [0, 3]
      segments:
        - from: [0, 0]
          to: [4.3, 2.5]
          arrow: true
          label: launch velocity
        - from: [0, 0]
          to: [4.3, 0]
          arrow: true
          color: a
          dashed: true
          label: horizontal component
        - from: [4.3, 0]
          to: [4.3, 2.5]
          arrow: true
          color: b
          dashed: true
          label: vertical component
    note: The launch velocity $v_i$, at angle $\theta$ above the horizontal, is the hypotenuse of a right-angled triangle. Its horizontal and vertical sides are the two components.
  - math: \ca{v_i\cos\theta} \qquad \cb{v_i\sin\theta}
    note: Cosine gives the side next to the angle, the horizontal component. Sine gives the side opposite the angle, the vertical component.
  - math: v_i = 20.0\ \text{m s}^{-1} \qquad \theta = 30.0^\circ
    note: A player kicks a rugby ball at this speed and angle above the ground.
  - math: v_i\cos\theta = 20.0\cos(30.0^\circ) = 17.3\ \text{m s}^{-1} \qquad v_i\sin\theta = 20.0\sin(30.0^\circ) = 10.0\ \text{m s}^{-1}
    note: The horizontal and vertical components of the kick.
```

The two components are independent from the moment of the kick. Nothing that happens to the horizontal component affects the vertical component. So one flight in two dimensions is treated as two separate motions in a straight line, one horizontal and one vertical. The two motions share only the time between launch and landing.

```practice
caption: resolving into components
questions:
  - ask: A soccer player strikes a free kick at $19.5\ \text{m s}^{-1}$, at $28.0^\circ$ above the ground. Calculate the horizontal and vertical components of the initial velocity.
    grade: achieved
    working:
      - math: v_i\cos\theta = 19.5\cos(28.0^\circ) = 17.2\ \text{m s}^{-1}
      - math: v_i\sin\theta = 19.5\sin(28.0^\circ) = 9.15\ \text{m s}^{-1}
  - ask: A shot-putter releases the shot at $13.5\ \text{m s}^{-1}$, at $38.0^\circ$ above the horizontal. Calculate the horizontal and vertical components of the initial velocity.
    grade: achieved
    working:
      - math: v_i\cos\theta = 13.5\cos(38.0^\circ) = 10.6\ \text{m s}^{-1}
      - math: v_i\sin\theta = 13.5\sin(38.0^\circ) = 8.31\ \text{m s}^{-1}
  - ask: A cricket fielder throws the ball in flat and fast, at $22.0\ \text{m s}^{-1}$ and $15.0^\circ$ above the horizontal. Calculate the horizontal and vertical components of the initial velocity.
    grade: achieved
    working:
      - math: v_i\cos\theta = 22.0\cos(15.0^\circ) = 21.3\ \text{m s}^{-1}
      - math: v_i\sin\theta = 22.0\sin(15.0^\circ) = 5.69\ \text{m s}^{-1}
```

---

## Horizontal and vertical motion

Every calculation in this lesson ignores air resistance. Then gravity is the only force on a projectile once it leaves the hand or boot. Gravity acts straight down. No force acts sideways, so the horizontal acceleration is zero and the horizontal velocity never changes. With $a = 0$, the distance equation $d = v_i t + \tfrac{1}{2}at^2$ becomes $d = v_i t$. This is the whole horizontal motion: a constant velocity, with the horizontal component $v_i\cos\theta$ as the $v_i$ in the equation.

The vertical motion is different. Gravity acts on the ball for the whole time it is in the air, so the vertical motion is free fall. The acceleration is $g = 9.8\ \text{m s}^{-2}$ downward. Take upward as positive. Then the acceleration is $a = -9.8\ \text{m s}^{-2}$ throughout the flight, while the ball rises and while it falls. The vertical component of the initial velocity, $v_i\sin\theta$, is the $v_i$ in whichever of the four equations of motion the question needs.

```figure
caption: The flight, 0.500 s after the kick
steps:
  - math: d = v_i t
    note: Horizontal distance, from the constant horizontal component of the velocity.
  - math: d = 17.3 \times 0.500 = 8.65\ \text{m}
  - math: v_f = v_i + at
    note: Vertical velocity, from free fall with $a = -9.8\ \text{m s}^{-2}$, applied to the vertical component of the launch velocity.
  - math: v_f = 10.0 + (-9.8)(0.500) = 5.10\ \text{m s}^{-1}
    note: Still positive, so the ball is still climbing at this instant.
```

The horizontal component of the velocity stays the same for the whole flight. The vertical component decreases at a constant rate, reaches zero at the highest point, and then increases downward, as for an object thrown straight up. A constant horizontal velocity combined with a constant vertical acceleration gives a curved path called a parabola. The motion is projectile motion, and its path is parabolic.

```practice
caption: horizontal and vertical motion
questions:
  - ask: A javelin leaves the thrower's hand with a horizontal velocity component of $22.0\ \text{m s}^{-1}$. Calculate the horizontal distance it travels in the first $1.50\ \text{s}$.
    grade: achieved
    working:
      - math: d = v_i t = 22.0 \times 1.50 = 33.0\ \text{m}
  - ask: The same javelin leaves the hand with a vertical velocity component of $9.00\ \text{m s}^{-1}$ upward. Calculate its vertical velocity $1.50\ \text{s}$ after release.
    grade: achieved
    working:
      - math: v_f = v_i + at
      - math: v_f = 9.00 + (-9.8)(1.50) = -5.70\ \text{m s}^{-1}
        note: Negative means the javelin is now moving downward.
  - ask: Explain why the horizontal component of the javelin's velocity stays the same throughout its flight, while the vertical component does not.
    grade: merit
    working:
      - note: Ignoring air resistance, nothing acts on the javelin sideways once it leaves the hand. Its horizontal acceleration is zero, so its horizontal velocity cannot change.
      - note: Gravity acts on the javelin for the whole flight. It gives the vertical component a constant downward acceleration of $9.8\ \text{m s}^{-2}$, the same as free fall.
      - note: The vertical component therefore decreases steadily, reaches zero at the highest point, and reverses.
```

---

## Time of flight and range

The time of flight is the time between the launch and the landing. Time is the one quantity the two directions share, so a time found from one direction can be used in the other. The time of flight comes from the vertical motion. A projectile launched from the ground lands when its vertical displacement is zero again. The distance equation $d = v_i t + \tfrac{1}{2}at^2$, applied to the vertical direction with $d = 0$, has two solutions: the launch at $t = 0$, and the landing.

```figure
caption: Time of flight, from the vertical motion returning to zero
steps:
  - math: d = v_i t + \tfrac{1}{2}at^2
    note: Vertical displacement is zero at the launch and at the landing, because the ball returns to the height it left from.
  - math: 0 = 10.0t - 4.9t^2
    note: Substitute the vertical component of the initial velocity and $a = -9.8\ \text{m s}^{-2}$.
  - math: 0 = t(10.0 - 4.9t)
  - math: t = 0\ \textsf{(the launch)} \quad\text{or}\quad t = 2.04\ \text{s}\ \textsf{(the landing)}
    note: The nonzero solution is the time of flight.
```

The symmetry of the flight gives the same total. A projectile that lands at its launch height takes as long to fall as it took to rise. At the highest point the vertical component of the velocity is momentarily zero, so $v_f = v_i + at$ with $v_f = 0$ gives the time to the highest point. The time of flight is twice that time.

The range is the horizontal distance the projectile travels before it lands. The horizontal velocity is constant, so the range is the horizontal component multiplied by the time of flight, $d = (v_i\cos\theta)t$.

```figure
caption: Range, from the shared time of flight
steps:
  - math: d = (v_i\cos\theta)t
  - math: d = 17.3 \times 2.04 = 35.3\ \text{m}
    note: The horizontal component found earlier, over the whole time of flight.
```

These methods for the time of flight and the range assume the launch and the landing are at the same height. If they are not, for example a ball kicked from a raised tee or a ball that must clear an obstacle, the vertical displacement at the landing is not zero. Solve the vertical equation for the moment the question asks about instead.

```practice
caption: time of flight and range
questions:
  - ask: A ball is launched with a vertical velocity component of $9.60\ \text{m s}^{-1}$, and lands at the same height it was launched from. Calculate the time it is in the air.
    grade: achieved
    working:
      - math: v_f = v_i + at \quad\Rightarrow\quad t_{top} = \tfrac{v_i}{g}
        note: At the highest point the vertical component of the velocity is momentarily zero.
      - math: t = \tfrac{2v_i}{g} = \tfrac{2 \times 9.60}{9.8} = 1.96\ \text{s}
        note: Twice the time to the highest point.
  - ask: A ball's horizontal velocity component is $12.0\ \text{m s}^{-1}$, and it is in the air for $1.50\ \text{s}$. Calculate the horizontal distance it travels.
    grade: achieved
    working:
      - math: d = v_i t = 12.0 \times 1.50 = 18.0\ \text{m}
  - ask: Jono throws a rugby ball to Mere, who is standing $4.00\ \text{m}$ away, at the same height the ball leaves his hand. The ball leaves his hand at $6.00\ \text{m s}^{-1}$, at $35.0^\circ$ above the horizontal. By calculating, decide whether the ball reaches her.
    grade: merit
    working:
      - math: v_i\cos\theta = 6.00\cos(35.0^\circ) = 4.91\ \text{m s}^{-1} \qquad v_i\sin\theta = 6.00\sin(35.0^\circ) = 3.44\ \text{m s}^{-1}
      - math: t = \tfrac{2v_i}{g} = \tfrac{2 \times 3.44}{9.8} = 0.702\ \text{s}
      - math: d = v_i t = 4.91 \times 0.702 = 3.45\ \text{m}
        note: Less than the $4.00\ \text{m}$ to Mere, so the ball lands short of her.
```

---

## Maximum height

The maximum height is the greatest vertical distance the projectile reaches above its launch point. At the highest point the vertical component of the velocity is momentarily zero. The ball has stopped rising and has not yet started to fall. Its horizontal velocity is unchanged. The equation $v_f^2 = v_i^2 + 2ad$, applied to the vertical direction with $v_f = 0$, gives the height directly. The time is not needed.

```figure
caption: Maximum height, where the vertical velocity is momentarily zero
steps:
  - math: v_f^2 = v_i^2 + 2ad
    note: The equation that omits time, which is not needed here.
  - math: 0 = 10.0^2 + 2(-9.8)d
    note: The vertical component of the initial velocity, and $v_f = 0$ at the highest point.
  - math: d = 5.10\ \text{m}
    note: The greatest height the ball reaches above the ground it was kicked from.
```

Maximum height, time of flight and range are three questions about the same flight. For each one, decide whether the question is about the vertical direction or the horizontal direction. Then choose the equation of motion that omits the quantity the question does not mention, and apply it to that direction alone.

```practice
caption: maximum height
questions:
  - ask: A volleyball serve leaves the hand with a vertical velocity component of $4.20\ \text{m s}^{-1}$. Calculate the maximum height the ball reaches above the point it was hit.
    grade: achieved
    working:
      - math: v_f^2 = v_i^2 + 2ad
      - math: 0 = 4.20^2 + 2(-9.8)d
      - math: d = 0.900\ \text{m}
  - ask: A basketball free throw leaves the hand with a vertical velocity component of $3.50\ \text{m s}^{-1}$. Calculate the maximum height the ball rises above the point of release.
    grade: achieved
    working:
      - math: v_f^2 = v_i^2 + 2ad
      - math: 0 = 3.50^2 + 2(-9.8)d
      - math: d = 0.625\ \text{m}
  - ask: A long jumper leaves the ground at $8.00\ \text{m s}^{-1}$, at $22.0^\circ$ above the horizontal. Calculate the maximum height reached during the jump.
    grade: merit
    working:
      - math: v_i\sin\theta = 8.00\sin(22.0^\circ) = 3.00\ \text{m s}^{-1}
      - math: v_f^2 = v_i^2 + 2ad
      - math: 0 = 3.00^2 + 2(-9.8)d
      - math: d = 0.459\ \text{m}
```

---

## Practice

```practice
questions:
  - ask: A shot-putter releases the shot at $11.0\ \text{m s}^{-1}$, at $40.0^\circ$ above the horizontal. Calculate the vertical component of the initial velocity.
    grade: achieved
    working:
      - math: v_i\sin\theta = 11.0\sin(40.0^\circ) = 7.07\ \text{m s}^{-1}
  - ask: State why the acceleration of a projectile is the same throughout its flight, both while it is rising and while it is falling, ignoring air resistance.
    grade: achieved
    working:
      - note: Gravity is the only force on the projectile once it is released. It acts the whole time the projectile is in the air, and does not pause or reverse at the highest point.
      - note: The acceleration is therefore a constant $9.8\ \text{m s}^{-2}$ downward, while the projectile rises and while it falls.
  - ask: A netball is thrown across the court, ignoring air resistance. Identify the type of motion, and state the only force acting on the ball while it is in the air, with its direction.
    grade: achieved
    working:
      - note: Projectile motion, along a parabolic path.
      - note: The only force is gravity, the ball's weight, acting vertically downward. No force acts horizontally.
  - ask: A golfer drives the ball into the air at $24.0\ \text{m s}^{-1}$, at $32.0^\circ$ above the horizontal. Show that the vertical component of the initial velocity is $12.7\ \text{m s}^{-1}$.
    grade: achieved
    from: "2023"
    working:
      - math: v_i\sin\theta = 24.0\sin(32.0^\circ)
      - math: v_i\sin\theta = 12.7\ \text{m s}^{-1}
  - ask: A player takes two penalty kicks with two different balls, kicking each at the same speed and the same angle above the ground. The second ball is heavier than the first. Ignoring air resistance, explain how the maximum height and the time in the air of the second ball compare with those of the first.
    grade: excellence
    from: "2025"
    working:
      - note: Ignoring air resistance, gravity gives every object the same acceleration, $9.8\ \text{m s}^{-2}$ downward, whatever its mass. This is the free fall result.
      - note: Both balls are kicked at the same speed and angle, so their vertical components of initial velocity, $v_i\sin\theta$, are the same.
      - note: The vertical motion depends only on the initial velocity and the acceleration, and mass appears in neither. So the maximum height and the time in the air are the same for both balls.
  - ask: At a kiwifruit-throwing competition, a competitor throws a kiwifruit at $14.0\ \text{m s}^{-1}$, at $45.0^\circ$ above the horizontal. Calculate the horizontal distance it travels before landing.
    grade: merit
    working:
      - math: v_i\cos\theta = v_i\sin\theta = 14.0\cos(45.0^\circ) = 9.90\ \text{m s}^{-1}
        note: At $45.0^\circ$ the two components are equal, because cosine and sine of $45^\circ$ are equal.
      - math: t = \tfrac{2v_i}{g} = \tfrac{2 \times 9.90}{9.8} = 2.02\ \text{s}
      - math: d = v_i t = 9.90 \times 2.02 = 20.0\ \text{m}
  - ask: A fielder throws the ball in at $26.0\ \text{m s}^{-1}$, at $36.0^\circ$ above the horizontal, releasing it from a height of $2.00\ \text{m}$ above the ground. Calculate the maximum height the ball reaches above the ground.
    grade: excellence
    from: "2023"
    working:
      - math: v_i\sin\theta = 26.0\sin(36.0^\circ) = 15.3\ \text{m s}^{-1}
      - math: v_f^2 = v_i^2 + 2ad
      - math: 0 = 15.3^2 + 2(-9.8)d
        note: The height risen above the release point, before the $2.00\ \text{m}$ release height is added.
      - math: d = 11.9\ \text{m}
      - math: 11.9 + 2.00 = 13.9\ \text{m}
        note: The maximum height above the ground, not above the fielder's hand.
  - ask: A player kicks a conversion at $22.0\ \text{m s}^{-1}$, at $30.0^\circ$ to the ground. The crossbar is $2.50\ \text{m}$ above the ground, and $30.0\ \text{m}$ from where the ball is kicked. By calculating, decide whether the ball clears the crossbar.
    grade: excellence
    from: "2025"
    working:
      - math: v_i\cos\theta = 22.0\cos(30.0^\circ) = 19.1\ \text{m s}^{-1}
      - math: d = v_i t \qquad\Rightarrow\qquad t = \tfrac{30.0}{19.1} = 1.57\ \text{s}
        note: The time to reach the crossbar horizontally, from the constant horizontal velocity.
      - math: v_i\sin\theta = 22.0\sin(30.0^\circ) = 11.0\ \text{m s}^{-1}
      - math: d = v_i t + \tfrac{1}{2}at^2
      - math: d = 11.0(1.57) - \tfrac{1}{2}(9.8)(1.57)^2 = 5.19\ \text{m}
        note: The height of the ball above the ground at that moment.
      - math: 5.19\ \text{m} > 2.50\ \text{m}
        note: The ball is above the crossbar as it passes over it, so the kick is good.
  - ask: A ball is launched from level ground at $20.0\ \text{m s}^{-1}$, at $30.0^\circ$ above the horizontal. State the speed and direction of its velocity the instant before it lands, and justify the answer.
    grade: excellence
    working:
      - math: v_i\cos\theta = 20.0\cos(30.0^\circ) = 17.3\ \text{m s}^{-1}
        note: The horizontal component is the same at landing as at launch. Ignoring air resistance, nothing acts on the ball horizontally.
      - math: v_i\sin\theta = 20.0\sin(30.0^\circ) = 10.0\ \text{m s}^{-1}
        note: The flight is symmetric about its highest point, so at landing the vertical component has the same size, now directed downward.
      - note: Both components match the launch values, with the vertical one reversed. The landing velocity is $20.0\ \text{m s}^{-1}$ at $30.0^\circ$ below the horizontal, the launch velocity mirrored in the ground.
  - ask: A cricket ball is hit into the air and lands on the ground at the height it was struck from. Ignoring air resistance, describe the forces on the ball, its acceleration, and its horizontal and vertical velocity throughout the flight, linking each to the one before.
    grade: excellence
    from: "2023"
    working:
      - note: Gravity is the only force on the ball once it leaves the bat. It is the ball's weight, constant in size and vertically downward. There is no horizontal force.
      - note: By $F = ma$, the acceleration follows the net force. It is a constant $9.8\ \text{m s}^{-2}$ downward for the whole flight, and there is no horizontal acceleration.
      - note: With no horizontal acceleration, the horizontal velocity stays constant from the bat to the ground.
      - note: The vertical velocity starts upward and decreases at $9.8\ \text{m s}^{-2}$, reaches zero at the highest point, then increases downward. At the ground it has the same size as at launch, now pointing down.
```

---

## Summary

A launch velocity splits into a horizontal component $v_i\cos\theta$ and a vertical component $v_i\sin\theta$, the two sides of a right-angled triangle. The flight is then two motions in a straight line at once. The horizontal component is constant, because without air resistance no force acts sideways. The vertical component is in free fall, with an acceleration of $9.8\ \text{m s}^{-2}$ downward. The two share only the time between launch and landing.

Time of flight comes from the vertical motion returning to its launch height, or from the symmetry of the flight. Range is that time multiplied by the horizontal component. Maximum height comes from the vertical equation with $v_f = 0$. Where the launch and the landing are not at the same height, solve the vertical equation for the height the question asks about.

The next lesson resolves a force into the same two components, adds several forces tip to tail, and asks what the net force does to an object's motion.
