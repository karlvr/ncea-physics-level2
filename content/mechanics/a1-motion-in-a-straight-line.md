# A1—Motion in a straight line

---

A moving object is described by five quantities: the distance $d$ it covers, the time $t$ it takes, the velocity $v_i$ it starts with, the velocity $v_f$ it ends with, and the acceleration $a$ connecting the two. A question gives three of the five and asks for a fourth; the fifth is never mentioned, and finding it before reaching for a relationship is the difference between guessing an equation and choosing one.

This lesson keeps every motion on one line, so a single number describes distance and velocity — no direction to resolve, no components to split. That waits for projectile motion, which puts these same equations to work in two directions at once.

---

## Distance, velocity and acceleration

Velocity is the rate distance changes: $v = \dfrac{\Delta d}{\Delta t}$, the distance covered divided by the time it takes.

```figure
caption: Average velocity from distance and time
steps:
  - math: v = \dfrac{\Delta d}{\Delta t}
    note: The distance covered divided by the time it takes.
  - math: v = \dfrac{850\ \text{m}}{50\ \text{s}}
    note: A jet boat covers $850\ \text{m}$ of straight river in $50\ \text{s}$. Substitute before dividing, so the units travel with the numbers.
  - math: v = 17\ \text{m s}^{-1}
```

Where the velocity itself changes, the same division gives an average over the interval, not the velocity at any one instant within it.

Acceleration is the rate velocity changes, in the same way distance changes into velocity: $a = \dfrac{\Delta v}{\Delta t}$, the change in velocity divided by the time it takes. The change in velocity is $v_f - v_i$, where $v_i$ is the velocity at the start of the interval and $v_f$ the velocity at its end — the resource sheet's own symbols, and the only ones this course uses for velocity.

```figure
caption: Average acceleration from a change in velocity
steps:
  - math: a = \dfrac{\Delta v}{\Delta t} = \dfrac{v_f - v_i}{t}
    note: The change in velocity divided by the time it takes.
  - math: a = \dfrac{20.0\ \text{m s}^{-1} - 8.0\ \text{m s}^{-1}}{6.0\ \text{s}}
    note: A ute speeds up from $8.0\ \text{m s}^{-1}$ to $20.0\ \text{m s}^{-1}$ over $6.0\ \text{s}$ on the open road.
  - math: a = 2.0\ \text{m s}^{-2}
```

Acceleration can be negative. Measuring distance and velocity in the direction the object is already travelling, a positive acceleration speeds it up and a negative one slows it down — the sign says whether the acceleration acts with the motion or against it.

The $d$ in these relationships is the straight-line separation between where the motion started and where it finished, not the length of whatever path was taken to get there. A jet boat that motors $120\ \text{m}$ upriver and then $40\ \text{m}$ back down has covered $160\ \text{m}$, but its displacement from where it set out is only $80\ \text{m}$ upriver — the two agree only when the motion never doubles back.

```practice
caption: distance, velocity and acceleration
questions:
  - ask: A ute travels $700\ \text{m}$ along a straight farm track in $50\ \text{s}$. Calculate its average velocity.
    grade: achieved
    working:
      - math: v = \dfrac{\Delta d}{\Delta t} = \dfrac{700\ \text{m}}{50\ \text{s}}
      - math: v = 14\ \text{m s}^{-1}
  - ask: A bowls ball is rolled across the green at $0.65\ \text{m s}^{-1}$ and comes to rest after $5.0\ \text{s}$. Calculate its average acceleration.
    grade: achieved
    from: "2024"
    working:
      - math: a = \dfrac{v_f - v_i}{t} = \dfrac{0 - 0.65\ \text{m s}^{-1}}{5.0\ \text{s}}
      - math: a = -0.13\ \text{m s}^{-2}
        note: Negative, since the ball is slowing rather than speeding up.
  - ask: A jet boat speeds $120\ \text{m}$ upriver, then reverses and travels $40\ \text{m}$ back downriver so its passengers can see a waterfall. Calculate the total distance the boat travels and its displacement from its starting point.
    grade: merit
    working:
      - math: \text{distance} = 120\ \text{m} + 40\ \text{m} = 160\ \text{m}
        note: The path length, counting both legs.
      - math: \text{displacement} = 120\ \text{m} - 40\ \text{m} = 80\ \text{m upriver}
        note: The straight-line separation from the start, in the direction of the overall motion.
```

Distance, velocity and acceleration, and the sign that shows whether an acceleration speeds an object up or slows it down, are the quantities every equation of motion in this standard is built from.

---

## Choosing the equation

Constant acceleration connects the five quantities four different ways.

```figure
caption: The four equations of motion
steps:
  - math: |
      \begin{array}{ll}
      v_f = v_i + at & d = v_i t + \tfrac{1}{2}at^2 \\[4pt]
      d = \dfrac{v_i + v_f}{2}t & v_f^2 = v_i^2 + 2ad
      \end{array}
    note: Each one connects four of the five quantities and leaves exactly one out.
```

$v_f = v_i + at$ has no $d$. $d = v_i t + \tfrac{1}{2}at^2$ has no $v_f$. $d = \dfrac{v_i+v_f}{2}t$ has no $a$. $v_f^2 = v_i^2 + 2ad$ has no $t$. A question states three of the five and asks for a fourth, which leaves the fifth neither given nor wanted — the equation missing that fifth quantity is the one to reach for.

```figure
caption: Choosing the equation that omits final velocity
steps:
  - math: v_i = 0 \qquad a = 0.40\ \text{m s}^{-2} \qquad t = 15\ \text{s} \qquad d = \, ?
    note: A cyclist accelerates from rest at $0.40\ \text{m s}^{-2}$ for $15\ \text{s}$. Three quantities given, one wanted — $v_f$ is neither, so the equation without $v_f$ is the one to use.
  - math: d = v_i t + \tfrac{1}{2}at^2
  - math: d = 0 + \tfrac{1}{2} \times 0.40 \times 15^2
    note: Substitute before evaluating, so each number keeps its unit and its meaning.
  - math: d = 45\ \text{m}
```

```figure
caption: Choosing the equation that omits time
steps:
  - math: v_i = 18.0\ \text{m s}^{-1} \qquad v_f = 0 \qquad d = 30.0\ \text{m} \qquad a = \, ?
    note: A ute brakes from $18.0\ \text{m s}^{-1}$ to rest over $30.0\ \text{m}$. Time never appears — neither given nor asked for — so the equation without $t$ is the one to use.
  - math: v_f^2 = v_i^2 + 2ad
  - math: 0^2 = 18.0^2 + 2a(30.0)
  - math: a = \dfrac{-18.0^2}{2 \times 30.0} = -5.4\ \text{m s}^{-2}
    note: Negative, since the acceleration acts opposite to the ute's direction of travel — it is braking.
```

```practice
caption: choosing the equation
questions:
  - ask: A tractor moving at $2.0\ \text{m s}^{-1}$ accelerates at $0.60\ \text{m s}^{-2}$ for $5.0\ \text{s}$. Calculate its final velocity.
    grade: achieved
    working:
      - math: v_f = v_i + at = 2.0 + 0.60 \times 5.0
      - math: v_f = 5.0\ \text{m s}^{-1}
  - ask: A netball player accelerates from rest at $0.50\ \text{m s}^{-2}$ over a straight-line sprint of $25\ \text{m}$. Calculate how long the sprint takes.
    grade: merit
    from: "2025"
    working:
      - math: d = v_i t + \tfrac{1}{2}at^2 \qquad\Rightarrow\qquad 25 = 0 + \tfrac{1}{2} \times 0.50 \times t^2
        note: $v_f$ is neither given nor asked for, so it is the equation without it. Rest gives $v_i = 0$, which drops a term before the rearranging starts.
      - math: t^2 = \dfrac{25 \times 2}{0.50} = 100
      - math: t = 10\ \text{s}
  - ask: A car brakes from $24.0\ \text{m s}^{-1}$ at a constant $3.0\ \text{m s}^{-2}$ until it stops. Calculate the distance it travels while braking.
    grade: merit
    working:
      - math: v_f^2 = v_i^2 + 2ad \qquad\Rightarrow\qquad 0 = 24.0^2 + 2(-3.0)d
        note: Braking is a deceleration, so $a$ is substituted as negative.
      - math: d = \dfrac{-24.0^2}{2 \times (-3.0)}
      - math: d = 96\ \text{m}
```

Reading a question for its three given quantities and its one omitted quantity, then substituting before evaluating, is the method every equation-of-motion question in this standard asks for.

---

## Motion graphs

A distance–time graph plots $d$ against $t$; its gradient is the velocity. A flat section means the object is at rest — no distance is being covered. A straight sloped section means a constant velocity, steeper meaning faster. A curving section means the gradient itself is changing, so the object is accelerating.

```figure
caption: Two motions on the same distance–time graph
steps:
  - graph:
      domain: [0, 5]
      curves:
        - poly: [4, 0]
          color: a
          label: constant velocity
        - poly: [0.8, 0, 0]
          color: b
          label: accelerating from rest
      xlabel: t (s)
      ylabel: d (m)
      xticks: [5]
      yticks: [20]
    note: One object moves at a constant velocity throughout. The other starts at rest and speeds up. Both cover the same $20\ \text{m}$ in the same $5.0\ \text{s}$.
  - math: v = \dfrac{20\ \text{m} - 0\ \text{m}}{5.0\ \text{s} - 0\ \text{s}} = 4.0\ \text{m s}^{-1}
    note: The gradient of the straight section is that object's constant velocity.
```

A velocity–time graph plots $v$ against $t$; its gradient is the acceleration, in the same way a distance–time graph's gradient is the velocity. The area between the line and the time axis is the distance covered — a rectangle for constant velocity, a triangle where the velocity climbs steadily from zero.

```figure
caption: Reading acceleration and distance from a velocity–time graph
steps:
  - graph:
      domain: [0, 10]
      curves:
        - poly: [2, 0]
          domain: [0, 4]
          label: speeding up
        - poly: [0, 8]
          domain: [4, 10]
          label: constant speed
      xlabel: t (s)
      ylabel: v (m s-1)
      xticks: [4, 10]
      yticks: [8]
    note: A cyclist speeds up from rest, then holds a constant speed for the rest of the ride.
  - math: a = \dfrac{8.0\ \text{m s}^{-1} - 0}{4.0\ \text{s} - 0} = 2.0\ \text{m s}^{-2}
    note: The gradient of the sloped section is the acceleration during it.
  - math: d_1 = \tfrac{1}{2} \times 4.0\ \text{s} \times 8.0\ \text{m s}^{-1} = 16\ \text{m}
    note: The area of the triangle under the sloped section is the distance covered while speeding up.
  - math: d_2 = 8.0\ \text{m s}^{-1} \times 6.0\ \text{s} = 48\ \text{m}
    note: The area of the rectangle under the flat section is the distance covered at constant speed.
  - math: d = 16\ \text{m} + 48\ \text{m} = 64\ \text{m}
    note: The total area under the graph is the total distance covered.
```

```practice
caption: reading motion graphs
questions:
  - ask: The graph shows a jet ski's velocity during a straight-line run. Calculate its acceleration.
    graph:
      domain: [0, 8]
      curves:
        - poly: [2, 0]
      xlabel: t (s)
      ylabel: v (m s-1)
      xticks: [8]
      yticks: [16]
    grade: achieved
    working:
      - math: a = \dfrac{\Delta v}{\Delta t} = \dfrac{v_f - v_i}{t}
        note: The gradient of a velocity–time graph is the acceleration.
      - math: a = \dfrac{16.0\ \text{m s}^{-1} - 0}{8.0\ \text{s} - 0}
      - math: a = 2.0\ \text{m s}^{-2}
  - ask: The graph shows a mountain bike's velocity as it speeds up and then holds a constant pace. Calculate the total distance the bike covers.
    graph:
      domain: [0, 9]
      curves:
        - poly: [2, 0]
          domain: [0, 5]
        - poly: [0, 10]
          domain: [5, 9]
      xlabel: t (s)
      ylabel: v (m s-1)
      xticks: [5, 9]
      yticks: [10]
    grade: merit
    working:
      - math: d_1 = \dfrac{v_i + v_f}{2}t = \dfrac{0 + 10.0\ \text{m s}^{-1}}{2} \times 5.0\ \text{s} = 25\ \text{m}
        note: The area of the triangle, while the bike is still speeding up — the same as the equation of motion that omits acceleration.
      - math: d_2 = vt = 10.0\ \text{m s}^{-1} \times 4.0\ \text{s} = 40\ \text{m}
        note: The rectangle, at constant pace.
      - math: d = 25\ \text{m} + 40\ \text{m} = 65\ \text{m}
```

Gradient and area turn a sketch into numbers without a single equation of motion — a distance–time graph's gradient is velocity, and a velocity–time graph's gradient is acceleration while its area is distance.

---

## Free fall

Every object in free fall accelerates at the same constant rate, $g = 9.8\ \text{m s}^{-2}$ downward, regardless of its mass. The four equations of motion apply exactly as before, with $a = g$. For a motion that only falls, taking downward as positive keeps every quantity positive, and no signs need managing.

```figure
caption: Free fall from rest
steps:
  - math: v_i = 0 \qquad a = g = 9.8\ \text{m s}^{-2} \qquad t = 1.5\ \text{s}
    note: A bolt dropped from scaffolding falls under gravity alone, starting from rest.
  - math: v_f = v_i + at = 0 + 9.8 \times 1.5
  - math: v_f = 15\ \text{m s}^{-1}
    note: Rounded to two significant figures, matching the time given.
  - math: d = v_i t + \tfrac{1}{2}at^2 = 0 + \tfrac{1}{2} \times 9.8 \times 1.5^2
  - math: d = 11\ \text{m}
```

An object thrown upward is still in free fall the whole time it is in the air — gravity acts on it going up as much as coming down, and only the direction of its velocity changes. Taking upward as positive, the acceleration is a constant $-9.8\ \text{m s}^{-2}$ throughout the flight, and at the top of the flight the velocity is momentarily zero.

```figure
caption: Maximum height, upward positive
steps:
  - math: v_i = 14.0\ \text{m s}^{-1} \qquad a = -9.8\ \text{m s}^{-2} \qquad v_f = 0
    note: A rugby ball is punted straight up at $14.0\ \text{m s}^{-1}$. At the top of its flight its velocity is momentarily zero.
  - math: v_f^2 = v_i^2 + 2ad
  - math: 0 = 14.0^2 + 2(-9.8)d
  - math: d = \dfrac{-14.0^2}{2 \times (-9.8)}
  - math: d = 10.0\ \text{m}
```

```practice
caption: free fall
questions:
  - ask: A tourist drops a stone from the Kawarau Bridge bungy platform. It falls for $2.5\ \text{s}$ before it hits the water below. Calculate its speed when it hits the water.
    grade: achieved
    working:
      - math: v_f = v_i + at = 0 + 9.8 \times 2.5
      - math: v_f = 25\ \text{m s}^{-1}
  - ask: A safety cone is dropped from a wharf and takes $3.0\ \text{s}$ to hit the water below. Calculate its speed on landing and the height of the wharf.
    grade: merit
    working:
      - math: v_f = v_i + at = 0 + 9.8 \times 3.0
      - math: v_f = 29\ \text{m s}^{-1}
      - math: d = v_i t + \tfrac{1}{2}at^2 = 0 + \tfrac{1}{2} \times 9.8 \times 3.0^2
      - math: d = 44\ \text{m}
```

Free fall is nothing more than the same four equations with $a = g = 9.8\ \text{m s}^{-2}$ and, once the motion reverses direction, a sign convention stated up front.

---

## Practice

```practice
questions:
  - ask: A ute travels $840\ \text{m}$ along a straight farm track in $60\ \text{s}$. Calculate its average velocity.
    grade: achieved
    working:
      - math: v = \dfrac{\Delta d}{\Delta t} = \dfrac{840\ \text{m}}{60\ \text{s}}
      - math: v = 14\ \text{m s}^{-1}
  - ask: A cyclist slows from $12.0\ \text{m s}^{-1}$ to $4.0\ \text{m s}^{-1}$ over $8.0\ \text{s}$ while braking gently. Calculate the distance covered while slowing down.
    grade: achieved
    working:
      - math: d = \dfrac{v_i + v_f}{2}t
        note: Acceleration is neither given nor asked for, so it is the equation without it.
      - math: d = \dfrac{12.0 + 4.0}{2} \times 8.0
      - math: d = 64\ \text{m}
  - ask: A window cleaner drops a squeegee, which leaves their hand moving at $1.0\ \text{m s}^{-1}$ downward. It falls for $2.0\ \text{s}$ before landing in the gutter below. Calculate its landing velocity and the distance it falls.
    grade: merit
    working:
      - math: v_f = v_i + at = 1.0 + 9.8 \times 2.0
      - math: v_f = 21\ \text{m s}^{-1}
        note: The initial $1.0\ \text{m s}^{-1}$ is not zero this time, since the squeegee left the hand already moving.
      - math: d = v_i t + \tfrac{1}{2}at^2 = 1.0 \times 2.0 + \tfrac{1}{2} \times 9.8 \times 2.0^2
      - math: d = 22\ \text{m}
  - ask: The graph shows a train's distance from its starting station, travelling in a straight line throughout its journey between two stops. Calculate its speed during each of the two sections shown, and state which section is faster.
    graph:
      domain: [0, 9]
      curves:
        - poly: [10, 0]
          domain: [0, 4]
        - poly: [15, -20]
          domain: [4, 9]
      xlabel: t (s)
      ylabel: d (m)
      xticks: [4, 9]
      yticks: [40, 115]
    grade: merit
    working:
      - math: v = \dfrac{\Delta d}{\Delta t}
        note: The gradient of a distance–time graph is the velocity.
      - math: v_1 = \dfrac{40\ \text{m} - 0\ \text{m}}{4.0\ \text{s} - 0\ \text{s}} = 10.0\ \text{m s}^{-1}
      - math: v_2 = \dfrac{115\ \text{m} - 40\ \text{m}}{9.0\ \text{s} - 4.0\ \text{s}} = 15.0\ \text{m s}^{-1}
      - note: The second section is faster.
  - ask: A rugby winger starts from rest and reaches $6.0\ \text{m s}^{-1}$ after $5.0\ \text{s}$ sprinting along the touchline to chase a loose ball. Calculate the player's acceleration and their displacement in this time. Then explain why the distance the player actually ran during the sprint might be greater than this displacement.
    grade: merit
    from: "2023"
    working:
      - math: a = \dfrac{\Delta v}{\Delta t} = \dfrac{6.0 - 0}{5.0}
      - math: a = 1.2\ \text{m s}^{-2}
      - math: d = \dfrac{v_i + v_f}{2}t = \dfrac{0 + 6.0}{2} \times 5.0
      - math: d = 15\ \text{m}
        note: The displacement — the straight-line separation between where the sprint started and where it ended.
      - note: A winger chasing a loose ball rarely runs in a perfectly straight line; swerving to beat defenders lengthens the path taken without changing the displacement.
  - ask: A jet boat travelling at $14.0\ \text{m s}^{-1}$ brakes to a stop over a distance of $20.0\ \text{m}$. Calculate its deceleration. If it had continued decelerating at that same rate from its original speed instead, how long would it take to slow to an idle speed of $1.5\ \text{m s}^{-1}$?
    grade: excellence
    working:
      - math: v_f^2 = v_i^2 + 2ad \qquad\Rightarrow\qquad 0 = 14.0^2 + 2a(20.0)
      - math: a = \dfrac{-14.0^2}{2 \times 20.0} = -4.9\ \text{m s}^{-2}
        note: The acceleration must be found before the question asked can be answered.
      - math: v_f = v_i + at \qquad\Rightarrow\qquad 1.5 = 14.0 + (-4.9)t
      - math: t = \dfrac{1.5 - 14.0}{-4.9}
      - math: t = 2.6\ \text{s}
  - ask: A ball is thrown straight up at $12.0\ \text{m s}^{-1}$ and lands back at the same height it was thrown from. Calculate the total time it spends in the air.
    grade: excellence
    working:
      - math: v_f = v_i + at \qquad\Rightarrow\qquad 0 = 12.0 + (-9.8)t
        note: The time to reach the top, where the velocity is momentarily zero.
      - math: t_{up} = \dfrac{12.0}{9.8} = 1.2\ \text{s}
      - note: By symmetry, the fall back down to the same height takes the same time as the rise.
      - math: t = 2 \times 1.2\ \text{s} = 2.4\ \text{s}
```

---

## Summary

Distance, velocity and acceleration are connected by four equations, each missing one of the five quantities $v_i$, $v_f$, $a$, $d$ and $t$. Reading a question for the three it gives and the one it asks for names the fifth, unmentioned quantity, and that names the equation to use.

A distance–time graph's gradient is velocity; a velocity–time graph's gradient is acceleration and its area is the distance covered. Both turn a sketch into a number without a single equation written down.

Free fall is the special case $a = g = 9.8\ \text{m s}^{-2}$, downward whether the object is rising or falling — a sign convention stated before the numbers go in, wherever a flight reverses direction.

Projectile motion, next, splits a launch velocity into a horizontal part and a vertical part and puts these same four equations to work on each separately. Nothing here changes; there is simply twice as much of it, one direction at a time.
