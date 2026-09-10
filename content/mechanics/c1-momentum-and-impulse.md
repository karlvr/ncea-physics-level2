# C1—Momentum and impulse

---

In Module B, $F = ma$ describes what a force does to an object at one instant: it gives the object an acceleration. This lesson looks at what a force does over a time interval. A force that acts for a time changes the motion of an object. Momentum measures that motion, and the change in momentum measures what the force did. This lesson works with one object: what its momentum is, how its momentum changes, and why the time a force acts for matters.

The next lesson, C2, adds a second object, and the two objects push on each other. This lesson stays with one object.

---

## Momentum

The momentum of an object is a measure of how much motion it has. It is the mass of the object multiplied by its velocity, $p = mv$. The unit is the kilogram metre per second, $\text{kg m s}^{-1}$. A heavier object or a faster object has more momentum. Velocity is a vector, so momentum is a vector too. Momentum points in the direction the object moves. Every calculation with momentum must keep that direction.

In this lesson every object moves along one straight line. On one line, a direction is written as a sign, positive or negative. Choose one direction as positive, for example to the right. Then a velocity to the right is positive, and a velocity to the left is negative. The momentum has the same sign as the velocity. A speed on its own tells you nothing about which way an object goes. A momentum with the correct sign always does.

```figure
caption: Momentum of a thrown ball
steps:
  - math: p = mv
    note: The product of mass and velocity, in kilogram metres per second.
  - math: p = 0.40 \times 9.0 = 3.6\ \text{kg m s}^{-1}
    note: A $0.40\ \text{kg}$ netball thrown down the court at $9.0\ \text{m s}^{-1}$, taken as the positive direction.
```

Momentum describes an object at one instant. To find it, multiply the mass by the velocity, and keep the sign of the velocity.

```practice
caption: momentum
questions:
  - ask: A $0.42\ \text{kg}$ rugby ball is passed at $14\ \text{m s}^{-1}$. Calculate its momentum, and give the correct unit.
    grade: achieved
    working:
      - math: p = mv
      - math: p = 0.42 \times 14 = 5.9\ \text{kg m s}^{-1}
  - ask: A $68\ \text{kg}$ cyclist and their bike travel at $7.5\ \text{m s}^{-1}$. Calculate their momentum.
    grade: achieved
    working:
      - math: p = mv
      - math: p = 68 \times 7.5 = 510\ \text{kg m s}^{-1}
  - ask: An empty shopping trolley rolling at $3.0\ \text{m s}^{-1}$ has a momentum of $45\ \text{kg m s}^{-1}$. Calculate the trolley's mass.
    grade: merit
    working:
      - math: p = mv
      - math: 45 = m \times 3.0
        note: The mass is unknown this time, so rearrange the same relationship.
      - math: m = 15\ \text{kg}
```

---

## Change in momentum

The momentum of an object changes when its velocity changes. A ball is thrown, a ball is stopped, or a ball rebounds off a wall. In each case the velocity changes, so the momentum changes. The change in momentum $\Delta p$ is the final momentum minus the initial momentum, $\Delta p = m v_f - m v_i$. The final velocity $v_f$ and the initial velocity $v_i$ keep their signs. The mass does not change in this lesson, so the sign of $\Delta p$ comes from the signs of $v_f$ and $v_i$. When an object reverses direction, one of the two velocities is negative. The subtraction then adds the two sizes together. So the change is larger for an object that rebounds than for an object that only stops.

```figure
caption: Stopping compared with rebounding
steps:
  - math: p_i = 0.16 \times 15 = 2.4\ \text{kg m s}^{-1}
    note: A $0.16\ \text{kg}$ hockey ball approaches a goalkeeper's pad at $15\ \text{m s}^{-1}$, taken as the positive direction.
  - math: |
      \begin{array}{ll}
      \textsf{stopped dead:} & \Delta p = 0 - 2.4 = -2.4\ \text{kg m s}^{-1} \\[6pt]
      \textsf{rebounds at 15 m s}^{-1}\textsf{:} & \Delta p = -2.4 - 2.4 = -4.8\ \text{kg m s}^{-1}
      \end{array}
    note: The ball's speed is the same either way, but reversing its direction doubles the change in momentum. The sign, positive or negative, is not optional.
```

The change in momentum depends only on the initial velocity and the final velocity. What happens between them does not change it.

```practice
caption: change in momentum
questions:
  - ask: A $0.42\ \text{kg}$ rugby ball travelling at $18\ \text{m s}^{-1}$ is caught by a player who holds it still. Calculate the change in momentum of the ball.
    grade: achieved
    working:
      - math: p = mv \quad\Rightarrow\quad \Delta p = mv_f - mv_i
      - math: \Delta p = 0.42 \times 0 - 0.42 \times 18 = -7.6\ \text{kg m s}^{-1}
        note: Negative, because the ball loses all its momentum in the positive direction.
  - ask: A $0.16\ \text{kg}$ hockey ball travelling at $20\ \text{m s}^{-1}$ rebounds off a goalkeeper's pad at $15\ \text{m s}^{-1}$ in the opposite direction. Calculate the change in momentum of the ball.
    grade: merit
    working:
      - math: p = mv \quad\Rightarrow\quad \Delta p = mv_f - mv_i
      - math: \Delta p = 0.16 \times (-15) - 0.16 \times 20 = -5.6\ \text{kg m s}^{-1}
        note: The rebound velocity is negative, because it is opposite to the ball's original direction.
  - ask: A $0.16\ \text{kg}$ cricket ball is bowled at $20\ \text{m s}^{-1}$ toward the batter, taken as the negative direction, and is hit back down the pitch at $25\ \text{m s}^{-1}$. Calculate the change in momentum of the ball.
    grade: merit
    working:
      - math: p = mv \quad\Rightarrow\quad \Delta p = mv_f - mv_i
      - math: \Delta p = 0.16 \times 25 - 0.16 \times (-20) = 7.2\ \text{kg m s}^{-1}
        note: Subtracting the negative incoming velocity adds to the change instead of reducing it.
```

---

## Impulse and force

A force changes the momentum of an object. Impulse measures that change. The impulse of a force is the force multiplied by the time it acts for, $F\Delta t$. It equals the change in momentum the force produces. Momentum and impulse are easy to confuse. Momentum describes one object at one instant, and needs no event. Impulse describes what a force does to that object between two instants.

```figure
caption: Where impulse comes from
steps:
  - math: F = ma
    note: The force on an object gives it an acceleration.
  - math: F = m\dfrac{\Delta v}{\Delta t}
    note: Acceleration is the rate at which the velocity changes.
  - math: F = \dfrac{m\Delta v}{\Delta t} = \dfrac{\Delta p}{\Delta t}
    note: $m\Delta v$ is the change in momentum, $\Delta p$.
  - math: \Delta p = F\Delta t
    note: Rearranged, a force acting for a stated time produces a stated change in momentum.
```

The impulse $F\Delta t$ is the change in momentum a force produces when it acts for a time $\Delta t$. Its unit is the newton second, $\text{N s}$. This is the same unit as momentum, $\text{kg m s}^{-1}$. The relationship works both ways. A known force and a known time give the change in momentum. A known change in momentum and a known time give the force.

```figure
caption: Force from momentum change and time
steps:
  - math: \Delta p = F\Delta t
  - math: 3.5 = F \times 5.0\times 10^{-4}
    note: A golf club changes the ball's momentum by $3.5\ \text{kg m s}^{-1}$ in the $5.0\times 10^{-4}\ \text{s}$ it is in contact with the ball.
  - math: F = 7.0\times 10^3\ \text{N}
```

The impulse relationship connects three quantities: the force, the time it acts for, and the change in momentum. A question gives two of them. Substitute the two known values into $\Delta p = F\Delta t$ and solve for the third.

```practice
caption: impulse and force
questions:
  - ask: A volleyball's momentum changes by $3.0\ \text{kg m s}^{-1}$ in $0.060\ \text{s}$ as it is set by a player. Calculate the average force the player applies to the ball.
    grade: achieved
    working:
      - math: \Delta p = F\Delta t
      - math: 3.0 = F \times 0.060
      - math: F = 50\ \text{N}
  - ask: A skateboarder's wheels apply an average force of $45\ \text{N}$ for $2.0\ \text{s}$ while pushing off. Calculate the change in momentum this produces.
    grade: achieved
    working:
      - math: \Delta p = F\Delta t
      - math: \Delta p = 45 \times 2.0 = 90\ \text{kg m s}^{-1}
  - ask: A $0.058\ \text{kg}$ tennis ball travelling at $22\ \text{m s}^{-1}$ is returned in the opposite direction at $18\ \text{m s}^{-1}$ by a racquet, in a contact time of $5.0\times 10^{-3}\ \text{s}$. Calculate the average force the racquet applies to the ball.
    grade: merit
    working:
      - math: p = mv \quad\Rightarrow\quad \Delta p = mv_f - mv_i
      - math: \Delta p = 0.058 \times 18 - 0.058 \times (-22) = 2.3\ \text{kg m s}^{-1}
        note: The incoming direction is negative, so the return adds to the change instead of cancelling it.
      - math: F = \dfrac{\Delta p}{\Delta t} = \dfrac{2.3}{5.0\times 10^{-3}} = 4.6\times 10^2\ \text{N}
```

---

## The force–time trade-off

The same change in momentum can come from a large force that acts for a short time, or from a small force that acts for a long time. In $\Delta p = F\Delta t$, the product of the force and the time is fixed by the change in momentum. If the time is longer, the force is smaller. A safety feature usually cannot make the change in momentum smaller. It can make that change take longer.

```figure
caption: Same change in momentum, different force
steps:
  - math: \Delta p = 0 - 0.50 \times 8.0 = -4.0\ \text{kg m s}^{-1}
    note: A $0.50\ \text{kg}$ ball thrown at $8.0\ \text{m s}^{-1}$ is caught two ways. Either way it ends at rest, so the change in momentum is the same. The initial velocity and the final velocity set it, not the catch.
  - math: |
      \begin{array}{ll}
      \textsf{rigid catch, } \Delta t = 0.050\ \text{s}: & F = \dfrac{-4.0}{0.050} = -80\ \text{N} \\[6pt]
      \textsf{cushioned catch, } \Delta t = 0.40\ \text{s}: & F = \dfrac{-4.0}{0.40} = -10\ \text{N}
      \end{array}
    note: The same impulse, spread over eight times the duration, needs one eighth the force.
```

```figure
caption: Reading impulse from a force–time graph
steps:
  - graph:
      domain: [0, 0.45]
      range: [0, 90]
      segments:
        - from: [0, 0]
          to: [0, 80]
          color: a
        - from: [0, 80]
          to: [0.05, 80]
          color: a
          label: rigid catch
        - from: [0.05, 80]
          to: [0.05, 0]
          color: a
        - from: [0, 0]
          to: [0, 10]
          color: b
        - from: [0, 10]
          to: [0.4, 10]
          color: b
          label: cushioned catch
        - from: [0.4, 10]
          to: [0.4, 0]
          color: b
      xticks: [0.05, 0.4]
      yticks: [10, 80]
      xlabel: t (s)
      ylabel: F (N)
    note: Impulse is the area under a force–time graph, and both catches enclose the same area. The tall, narrow pulse and the low, wide one deliver the same $4.0\ \text{kg m s}^{-1}$.
```

A car crash follows the same relationship as a cushioned catch. The crash brings the car and its passenger to rest. The change in momentum $\Delta p$ depends only on the mass and the speed lost. Nothing else changes it. A crumple zone does not change $\Delta p$. It folds as the car stops, so the car takes longer to stop. This makes $\Delta t$ longer. A longer $\Delta t$ for the same $\Delta p$ gives a smaller force $F$ on the passenger. An airbag does the same job for the passenger. It cushions the passenger over the last few centimetres, which makes $\Delta t$ longer again for the same $\Delta p$.

To explain a safety feature, follow three steps. State that the change in momentum is fixed by the mass and the speed lost. State that the feature makes the stopping time longer. Conclude from $\Delta p = F\Delta t$ that the force is smaller.

```practice
caption: force and time
questions:
  - ask: A $900\ \text{kg}$ car crashes into a rigid wall, its momentum changing by $1.8\times 10^4\ \text{kg m s}^{-1}$ over $0.040\ \text{s}$. Calculate the average force on the car.
    grade: achieved
    working:
      - math: \Delta p = F\Delta t \quad\Rightarrow\quad F = \dfrac{\Delta p}{\Delta t}
      - math: F = \dfrac{1.8\times 10^4}{0.040} = 4.5\times 10^5\ \text{N}
  - ask: The same car instead has a crumple zone, which extends the collision to $0.25\ \text{s}$ for the same change in momentum. Calculate the average force this time, and state what the comparison with the rigid wall shows.
    grade: merit
    working:
      - math: F = \dfrac{\Delta p}{\Delta t} = \dfrac{1.8\times 10^4}{0.25} = 7.2\times 10^4\ \text{N}
      - note: The crumple zone reduces the force to about a sixth, for the same change in momentum.
  - ask: Explain why airbags reduce the force experienced by a driver in a crash, compared with hitting the steering wheel directly.
    grade: merit
    working:
      - math: \Delta p = F\Delta t
        note: The driver's change in momentum, from the crash speed to rest, is the same whichever way the driver stops.
      - math: \Delta t_{\text{airbag}} > \Delta t_{\text{wheel}} \quad\Rightarrow\quad F_{\text{airbag}} < F_{\text{wheel}}
        note: The airbag cushions the stop and extends the time it takes. For the same $\Delta p$, a longer $\Delta t$ means a smaller average force.
```

---

## Practice

```practice
questions:
  - ask: A $62\ \text{kg}$ netball centre sprints at $5.0\ \text{m s}^{-1}$ down the court. Calculate her momentum, and give the correct unit.
    grade: achieved
    working:
      - math: p = mv
      - math: p = 62 \times 5.0 = 3.1\times 10^2\ \text{kg m s}^{-1}
  - ask: Returning a smash, a $0.0050\ \text{kg}$ badminton shuttle travelling at $60\ \text{m s}^{-1}$ is stopped dead by the back curtain of the court. Calculate the change in momentum of the shuttle.
    grade: achieved
    working:
      - math: p = mv \quad\Rightarrow\quad \Delta p = mv_f - mv_i
      - math: \Delta p = 0.0050 \times 0 - 0.0050 \times 60 = -0.30\ \text{kg m s}^{-1}
  - ask: State what the term impulse means, and give its unit.
    grade: achieved
    from: "2023"
    working:
      - note: Impulse is the change in momentum a force produces by acting for a time, $\Delta p = F\Delta t$.
      - note: Its unit is the newton second, $\text{N s}$, the same as the unit of momentum, $\text{kg m s}^{-1}$.
  - ask: A $1600\ \text{kg}$ ute travelling at $15\ \text{m s}^{-1}$ brakes to a stop in $4.0\ \text{s}$. Calculate the average braking force.
    grade: merit
    working:
      - math: \Delta p = m v_f - m v_i = 1600 \times 0 - 1600 \times 15 = -2.4\times 10^4\ \text{kg m s}^{-1}
        note: With the direction of travel positive, the ute loses all this momentum as it comes to rest.
      - math: F = \dfrac{\Delta p}{\Delta t} = \dfrac{-2.4\times 10^4}{4.0} = -6.0\times 10^3\ \text{N}
  - ask: Explain the difference between the momentum of a ball and the impulse on it.
    grade: merit
    working:
      - note: Momentum is a property of the ball at one instant, $p = mv$. It needs no event. A mass and a velocity give it directly.
      - note: Impulse is what a force does to the ball over an interval, $F\Delta t$. It is the change in the ball's momentum between two instants, not the momentum itself.
      - note: The two share a unit, and both are vectors. Momentum describes one instant. Impulse is the change between two instants.
  - ask: A $0.024\ \text{kg}$ squash ball travelling at $28\ \text{m s}^{-1}$ rebounds off the front wall at $24\ \text{m s}^{-1}$ in the opposite direction. Calculate the change in momentum of the ball.
    grade: merit
    working:
      - math: p = mv \quad\Rightarrow\quad \Delta p = mv_f - mv_i
      - math: \Delta p = 0.024 \times (-24) - 0.024 \times 28 = -1.2\ \text{kg m s}^{-1}
  - ask: A $0.40\ \text{kg}$ netball travelling at $12\ \text{m s}^{-1}$ is caught by a goal shoot, who lets her hands move back with the ball, bringing it to rest in $0.60\ \text{s}$. State what impulse means, then calculate the average force the goal shoot's hands apply to the ball.
    grade: merit
    from: "2023"
    working:
      - math: \Delta p = F\Delta t
        note: Impulse is the change in momentum a force produces.
      - math: \Delta p = m v_f - m v_i = 0.40 \times 0 - 0.40 \times 12 = -4.8\ \text{kg m s}^{-1}
        note: With the direction of the throw positive, the ball loses all its momentum as it comes to rest.
      - math: F = \dfrac{\Delta p}{\Delta t} = \dfrac{-4.8}{0.60} = -8.0\ \text{N}
  - ask: A jet boat's rubber fender lets it bump gently against a wharf, crushing a little rather than staying rigid. Explain, using the impulse relationship, why the fender reduces the force on the boat compared with an unfendered hit.
    grade: excellence
    from: "2025"
    working:
      - math: \Delta p = F\Delta t
        note: The boat's change in momentum, from its approach speed to rest, depends only on its mass and the speed it loses. The fender does not change it.
      - math: \Delta t_{\text{fender}} > \Delta t_{\text{rigid}} \quad\Rightarrow\quad F_{\text{fender}} < F_{\text{rigid}}
        note: The fender crushes, which extends the time the boat takes to stop. For the same $\Delta p$, a longer $\Delta t$ means a smaller average force.
      - note: The fender therefore lowers the force on the hull and protects it from damage.
  - ask: A $0.15\ \text{kg}$ kiwifruit falls freely for $0.50\ \text{s}$ from a packing-line conveyor into a padded collection bin, which brings it to rest over $0.20\ \text{s}$. Calculate the average net force on the kiwifruit as it is brought to rest.
    grade: excellence
    working:
      - math: v_f = v_i + at = 0 + 9.8 \times 0.50 = 4.9\ \text{m s}^{-1}
        note: The speed the kiwifruit reaches before it lands, with downward positive. Free fall gives this speed, and the change in momentum needs it first.
      - math: \Delta p = m v_f - m v_i = 0.15 \times 0 - 0.15 \times 4.9 = -0.74\ \text{kg m s}^{-1}
        note: The bin brings the kiwifruit to rest, so this is the full change in momentum.
      - math: F = \dfrac{\Delta p}{\Delta t} = \dfrac{-0.74}{0.20} = -3.7\ \text{N}
        note: Negative, so the net force points upward and opposes the fall. The bin pushes up harder than gravity pulls down.
  - ask: A tramper abseiling down a bluff is caught by a dynamic climbing rope, which stretches, instead of a static rope of the same length, which does not. Explain, using the impulse relationship, why the dynamic rope reduces the force on the tramper.
    grade: excellence
    working:
      - math: \Delta p = F\Delta t
        note: The tramper's change in momentum, from falling speed to rest, is the same whichever rope catches them.
      - math: \Delta t_{\text{dynamic}} > \Delta t_{\text{static}} \quad\Rightarrow\quad F_{\text{dynamic}} < F_{\text{static}}
        note: The dynamic rope stretches, so it takes longer to stop the fall. A longer $\Delta t$ for the same $\Delta p$ means a smaller average force.
      - note: The dynamic rope therefore reduces the force on the tramper, and the catch is safer.
```

---

## Summary

Momentum is mass multiplied by velocity, $p = mv$. It is a vector, so its sign, positive or negative, gives its direction. The change in momentum, $\Delta p = m v_f - m v_i$, depends only on the initial velocity and the final velocity. An object that reverses direction has a larger change in momentum than an object that only stops.

A force that acts for a time produces a change in momentum: $\Delta p = F\Delta t$. The product $F\Delta t$ is the impulse. This is $F = ma$ applied over a time interval instead of at one instant. The event often sets $\Delta p$, as when a car stops or a ball is caught. It does not set $\Delta t$. A crumple zone, an airbag, or hands drawn back with a catch all make $\Delta t$ longer. Each gives a smaller force for the same change in momentum.

The next lesson, C2, puts a second object in contact with the first. Each object pushes on the other, and the lesson asks what the pair does together.
