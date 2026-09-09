# B1—Force and acceleration

---

Module A described how something moves without asking why: distance, velocity and acceleration, related by four equations that never mention force. A force is why — the push or pull that changes an object's motion — and $F = ma$, the relationship from the resource sheet, connects the two. A launch velocity was split into horizontal and vertical components in A2, using $v\cos\theta$ and $v\sin\theta$; a force is a vector in exactly the same sense, and splits the same way. Several forces acting on one object add together as vectors to a single net force, and that net force is the one $F = ma$ uses.

---

## Adding forces

A force has a size and a direction, so two forces acting on the same object add the way any two vectors do: tip to tail. Draw the first force, then draw the second starting from the tip of the first — the order does not matter — and the resultant runs from the tail of the first to the tip of the last. This resultant is called the net force: the single force that has the same effect on the object as every force acting together.

```figure
caption: Adding two forces tip to tail
steps:
  - graph:
      domain: [0, 700]
      range: [0, 900]
      segments:
        - from: [0, 0]
          to: [0, 800]
          arrow: true
          label: 800 N forward
      xlabel: sideways force (N)
      ylabel: forward force (N)
    note: The engine of a jet boat pushes it forward with a force of $800\ \text{N}$.
  - graph:
      domain: [0, 700]
      range: [0, 900]
      segments:
        - from: [0, 0]
          to: [0, 800]
          arrow: true
          label: 800 N forward
        - from: [0, 800]
          to: [600, 800]
          arrow: true
          label: 600 N sideways
      xlabel: sideways force (N)
      ylabel: forward force (N)
    note: The current pushes the boat sideways with a force of $600\ \text{N}$, drawn from the tip of the first force — forces add tip to tail, in whichever order they are drawn.
  - graph:
      domain: [0, 700]
      range: [0, 900]
      segments:
        - from: [0, 0]
          to: [0, 800]
          arrow: true
          label: 800 N forward
        - from: [0, 800]
          to: [600, 800]
          arrow: true
          label: 600 N sideways
        - from: [0, 0]
          to: [600, 800]
          arrow: true
          dashed: true
          label: resultant
      xlabel: sideways force (N)
      ylabel: forward force (N)
    note: The resultant closes the triangle, from the tail of the first force to the tip of the last.
  - math: F_{net} = \sqrt{800^2 + 600^2} = 1000\ \text{N}
    note: The two forces are perpendicular, so the resultant is the hypotenuse of a right triangle — its magnitude follows from Pythagoras' theorem.
  - math: \theta = \tan^{-1}\left(\frac{600}{800}\right) = 36.9^\circ
    note: The direction follows from the tangent ratio, measured here from the forward direction.
```

```practice
caption: adding perpendicular forces
questions:
  - ask: A sail pushes a yacht forward with a force of $30\ \text{N}$ while the current pushes it sideways with a force of $40\ \text{N}$, perpendicular to the sail's force. Calculate the magnitude of the resultant force.
    grade: achieved
    working:
      - math: F_{net} = \sqrt{F_1^2 + F_2^2}
        note: The two forces act at right angles, so the resultant is the hypotenuse of the triangle they make.
      - math: F_{net} = \sqrt{30^2 + 40^2}
      - math: F_{net} = 50\ \text{N}
  - ask: A kayak is paddled forward with a force of $80\ \text{N}$ while the current pushes it sideways with a force of $60\ \text{N}$, perpendicular to the paddling force. Calculate the magnitude and direction of the resultant force.
    grade: merit
    working:
      - math: F_{net} = \sqrt{F_1^2 + F_2^2} = \sqrt{80^2 + 60^2} = 100\ \text{N}
      - math: \tan\theta = \frac{60}{80} \quad\Rightarrow\quad \theta = 36.9^\circ
        note: Measured from the paddling direction.
```

Two forces at any angle reduce to a single net force this way. Where they happen to lie perpendicular, Pythagoras and the tangent ratio give it directly; the net force found either way is the one $F = ma$ will need once acceleration enters.

---

## Components of a force

A force can also be split apart, the reverse of adding: a single force at an angle becomes two forces, one along each of two perpendicular directions, that together would have exactly the same effect as the original one. The split uses the same ratios A2 used to resolve a launch velocity: the component along the reference direction is $F\cos\theta$, and the component perpendicular to it is $F\sin\theta$, where $\theta$ is the angle between the force and the reference direction.

```figure
caption: Splitting a force into components
steps:
  - graph:
      domain: [0, 220]
      range: [0, 150]
      segments:
        - from: [0, 0]
          to: [173, 100]
          arrow: true
          label: 200 N
    note: A rope pulls a crate across the floor. The rope makes an angle of $30^\circ$ with the ground, and the tension in the rope is $200\ \text{N}$.
  - graph:
      domain: [0, 220]
      range: [0, 150]
      segments:
        - from: [0, 0]
          to: [173, 100]
          arrow: true
          label: 200 N
        - from: [0, 0]
          to: [173, 0]
          arrow: true
          dashed: true
          label: horizontal component
        - from: [173, 0]
          to: [173, 100]
          arrow: true
          dashed: true
          label: vertical component
    note: Drop the force onto each axis — the horizontal and vertical components are the legs of a right triangle with the force itself as the hypotenuse.
  - math: F\cos 30^\circ = 200 \times \cos 30^\circ = 173\ \text{N}
    note: The horizontal component uses cosine, because the angle is measured from the horizontal — the same rule A2 used to split a launch velocity into components.
  - math: F\sin 30^\circ = 200 \times \sin 30^\circ = 100\ \text{N}
    note: The vertical component uses sine, the remaining leg of the triangle.
```

```practice
caption: components of a force
questions:
  - ask: A rope pulls a sled at $40^\circ$ to the ground with a tension of $50\ \text{N}$. Calculate the vertical component of the tension.
    grade: achieved
    working:
      - math: F\sin 40^\circ = 50 \times \sin 40^\circ
      - math: F\sin 40^\circ = 32\ \text{N}
  - ask: A garden hose reel is dragged by a rope at $60^\circ$ to the ground with a tension of $180\ \text{N}$. Calculate the horizontal and vertical components of the tension.
    grade: merit
    working:
      - math: F\cos 60^\circ = 180 \times \cos 60^\circ = 90\ \text{N}
        note: The horizontal component.
      - math: F\sin 60^\circ = 180 \times \sin 60^\circ = 156\ \text{N}
        note: The vertical component.
```

Splitting a force into components makes it possible to combine it with forces that already lie along an axis — a rope pulling at an angle, added to a friction force that acts only along the ground.

---

## Net force and $F = ma$

Forces acting along the same line combine by addition alone: forces pushing the same way add, and a force pushing the opposite way subtracts. The result is the net force — the same vector sum as tip-to-tail addition, simplified because every force lies on one line. When the net force is zero, the forces are balanced and nothing about the object's motion changes; B2 studies that case. When the net force is not zero, the object accelerates. The resource sheet writes this as $F = ma$; because several forces are usually involved, this lesson writes the net force as $F_{net}$, so $F_{net} = ma$.

A force diagram usually draws every force from the object itself, rather than tip to tail — the construction that finds the resultant is a separate step from the diagram of what is acting.

```figure
caption: Combining forces along one line
steps:
  - graph:
      domain: [-600, 2600]
      range: [-400, 400]
      segments:
        - from: [0, 0]
          to: [2400, 0]
          arrow: true
          label: 2400 N tow force
    note: A quad bike tows a firewood trailer, total mass $800\ \text{kg}$, along a farm track. The tow rope pulls with $2400\ \text{N}$.
  - graph:
      domain: [-600, 2600]
      range: [-400, 400]
      segments:
        - from: [0, 0]
          to: [2400, 0]
          arrow: true
          label: 2400 N tow force
        - from: [0, 0]
          to: [-400, 0]
          arrow: true
          label: 400 N resisting
    note: The trailer's wheels resist the motion with $400\ \text{N}$, acting the opposite way — drawn from the same point, opposing forces are easy to compare.
  - math: F_{net} = 2400 - 400 = 2000\ \text{N}
    note: Forces acting along the same line combine by addition alone — the one opposing the motion subtracts.
  - math: a = \frac{F_{net}}{m} = \frac{2000}{800} = 2.5\ \text{m s}^{-2}
    note: The net force accelerates the whole trailer, so the mass is the total being towed.
```

```figure
caption: Two perpendicular forces, one acceleration
steps:
  - math: F_{net} = \sqrt{3000^2 + 4000^2} = 5000\ \text{N}
    note: Two tugboats tow a barge of mass $5000\ \text{kg}$. One pulls with $3000\ \text{N}$; the other, perpendicular to the first, pulls with $4000\ \text{N}$. The two forces act on the barge as a single resultant.
  - math: a = \frac{F_{net}}{m} = \frac{5000}{5000} = 1.0\ \text{m s}^{-2}
```

```practice
caption: net force and acceleration
questions:
  - ask: A net force of $45\ \text{N}$ acts on a $15\ \text{kg}$ crate. Calculate its acceleration.
    grade: achieved
    working:
      - math: F = ma \quad\Rightarrow\quad a = \frac{F_{net}}{m}
      - math: a = \frac{45}{15}
      - math: a = 3.0\ \text{m s}^{-2}
  - ask: A packing crate of mass $50\ \text{kg}$ is pushed with a force of $300\ \text{N}$ while an opposing force of $50\ \text{N}$ acts against it. Calculate its acceleration.
    grade: merit
    working:
      - math: F_{net} = F_{push} - F_{opposing} = 300 - 50 = 250\ \text{N}
      - math: a = \frac{F_{net}}{m} = \frac{250}{50} = 5.0\ \text{m s}^{-2}
  - ask: Two ropes pull a canoe out of the water, perpendicular to each other — one along the sand with $50\ \text{N}$, the other up the bank with $120\ \text{N}$. The canoe and trailer have a combined mass of $65\ \text{kg}$. Calculate the acceleration.
    grade: merit
    working:
      - math: F_{net} = \sqrt{F_1^2 + F_2^2} = \sqrt{50^2 + 120^2} = 130\ \text{N}
      - math: a = \frac{F_{net}}{m} = \frac{130}{65} = 2.0\ \text{m s}^{-2}
```

---

## Weight

Every object near Earth's surface is pulled downward by gravity, with a force called weight: $F_w = mg$, where $g = 9.8\ \text{m s}^{-2}$ is given on every paper. Weight is a force, in newtons; mass is the amount of matter in the object, in kilograms — the two are proportional, not the same quantity, and a question that gives one is not giving the other.

```figure
caption: Weight and mass
steps:
  - math: F_w = mg = 12 \times 9.8 = 120\ \text{N}
    note: Weight is the pull of gravity on a $12\ \text{kg}$ crate's mass. Mass is a property of the crate; weight is the force gravity exerts on that mass — a beam balance measures one, a spring scale the other.
  - graph:
      domain: [-100, 100]
      range: [-150, 150]
      segments:
        - from: [0, 0]
          to: [0, -120]
          arrow: true
          label: weight, 120 N
        - from: [0, 0]
          to: [0, 120]
          arrow: true
          label: support force
    note: While the crate sits on the table, the table pushes back with a support force. The two vertical forces are equal and opposite — the balance B2 studies in general.
```

```practice
caption: weight and mass
questions:
  - ask: Calculate the weight force of an $8.0\ \text{kg}$ cat.
    grade: achieved
    working:
      - math: F_w = mg = 8.0 \times 9.8
      - math: F_w = 78\ \text{N}
  - ask: A sack of stock feed has a weight force of $245\ \text{N}$. Calculate its mass.
    grade: merit
    working:
      - math: F_w = mg \quad\Rightarrow\quad m = \frac{245}{9.8}
      - math: m = 25\ \text{kg}
        note: Rearranged — weight is given, and mass is what the question wants, not the other way around.
```

Weight is one more force to include whenever an object's forces are summed — often the only vertical one, balanced by a support force exactly as large while the object stays on its support.

---

## Friction

Friction is the force between two surfaces in contact that resists one sliding across the other, acting along the surface and opposing the direction of sliding — or the direction an object would slide, if it is not moving yet. Nothing on the resource sheet gives its size directly; friction is found the way any other unknown force is, by rearranging $F_{net} = ma$ once every other force and the acceleration are known.

```figure
caption: Friction from the net force
steps:
  - math: F_{net} = ma = 25 \times 2.0 = 50\ \text{N}
    note: A kayak of mass $25\ \text{kg}$ is towed up a boat ramp by a rope pulling with $150\ \text{N}$, and accelerates at $2.0\ \text{m s}^{-2}$. This is the net force needed to produce that acceleration — friction has not entered yet.
  - math: F_{net} = F - F_f \quad\Rightarrow\quad F_f = F - F_{net}
    note: Friction is one more force in the sum, opposing the motion, so it subtracts from the tow force to leave the net force above.
  - math: F_f = 150 - 50 = 100\ \text{N}
```

```practice
caption: finding friction
questions:
  - ask: A crate slides to the right across a rough floor. State the direction friction acts on the crate.
    grade: achieved
    working:
      - note: Friction opposes the sliding, so it acts to the left, opposite the direction the crate moves across the floor.
  - ask: A toboggan of mass $60\ \text{kg}$ is pulled by a rope with a force of $300\ \text{N}$ and accelerates at $3.0\ \text{m s}^{-2}$. Calculate the friction force acting on it.
    grade: merit
    working:
      - math: F_{net} = ma = 60 \times 3.0 = 180\ \text{N}
      - math: F_{net} = F_{pull} - F_f \quad\Rightarrow\quad F_f = 300 - 180 = 120\ \text{N}
  - ask: A trolley of mass $15\ \text{kg}$ is pushed with a force of $90\ \text{N}$ and accelerates at $2.0\ \text{m s}^{-2}$. Calculate the friction force acting on it.
    grade: merit
    working:
      - math: F_{net} = ma = 15 \times 2.0 = 30\ \text{N}
      - math: F_{net} = F_{push} - F_f \quad\Rightarrow\quad F_f = 90 - 30 = 60\ \text{N}
```

---

## Practice

```practice
questions:
  - ask: Calculate the weight force of a $10\ \text{kg}$ chilly bin full of ice.
    grade: achieved
    working:
      - math: F_w = mg = 10 \times 9.8
      - math: F_w = 98\ \text{N}
  - ask: Two tractors pull a stuck ute out of mud with ropes at right angles — one pulls with $900\ \text{N}$, the other with $1200\ \text{N}$. Calculate the magnitude of the resultant force.
    grade: achieved
    working:
      - math: F_{net} = \sqrt{F_1^2 + F_2^2}
      - math: F_{net} = \sqrt{900^2 + 1200^2}
      - math: F_{net} = 1500\ \text{N}
  - ask: A tow rope pulls a dinghy up a slipway at $53^\circ$ to the horizontal with a tension of $250\ \text{N}$. Calculate the horizontal and vertical components of the tension.
    grade: merit
    working:
      - math: F\cos 53^\circ = 250 \times \cos 53^\circ = 150\ \text{N}
        note: The horizontal component.
      - math: F\sin 53^\circ = 250 \times \sin 53^\circ = 200\ \text{N}
        note: The vertical component.
  - ask: A wheelie bin of mass $25\ \text{kg}$ is pushed with a force of $140\ \text{N}$ while friction resists with $40\ \text{N}$. Calculate its acceleration.
    grade: merit
    working:
      - math: F_{net} = F_{push} - F_f = 140 - 40 = 100\ \text{N}
      - math: a = \frac{F_{net}}{m} = \frac{100}{25} = 4.0\ \text{m s}^{-2}
  - ask: A crate of onions, mass $70\ \text{kg}$, is dragged across a shed floor by a rope with a force of $280\ \text{N}$ and accelerates at $2.5\ \text{m s}^{-2}$. Calculate the friction force acting on it.
    grade: merit
    working:
      - math: F_{net} = ma = 70 \times 2.5 = 175\ \text{N}
      - math: F_{net} = F_{pull} - F_f \quad\Rightarrow\quad F_f = 280 - 175 = 105\ \text{N}
  - ask: Two stones of different mass are dropped from the same height at the same time, air resistance ignored. Explain why they land at the same time.
    grade: merit
    working:
      - math: F_{net} = F_w = mg
        note: Weight is the only force acting, ignoring air resistance, and it is proportional to mass.
      - math: a = \frac{F_{net}}{m} = \frac{mg}{m} = g
        note: The mass cancels, so every object has the same acceleration whatever it weighs.
      - note: Both stones accelerate at $g$ from the same height, so they land at the same time.
  - ask: Two people pull a dinghy out of the water using ropes at right angles — one pulls with $100\ \text{N}$ along the sand, the other with $240\ \text{N}$ up the bank. The dinghy and trailer have a combined mass of $130\ \text{kg}$. Calculate the dinghy's acceleration.
    grade: merit
    working:
      - math: F_{net} = \sqrt{F_1^2 + F_2^2} = \sqrt{100^2 + 240^2}
        note: The two pulls are perpendicular, so the resultant follows from Pythagoras' theorem before the acceleration can be found.
      - math: F_{net} = 260\ \text{N}
      - math: a = \frac{F_{net}}{m} = \frac{260}{130} = 2.0\ \text{m s}^{-2}
  - ask: A lift cage of mass $900\ \text{kg}$ accelerates upward at $1.2\ \text{m s}^{-2}$. Calculate the tension in the supporting cable.
    grade: excellence
    working:
      - math: F_w = mg = 900 \times 9.8 = 8820\ \text{N}
        note: The weight has to be found before the tension can be, since both act on the cage.
      - math: F_{net} = ma = 900 \times 1.2 = 1080\ \text{N}
      - math: F_{net} = F_T - F_w \quad\Rightarrow\quad F_T = F_{net} + F_w
        note: The tension acts upward and the weight downward, so the tension must supply both the net force and enough to balance the weight.
      - math: F_T = 1080 + 8820 = 9900\ \text{N}
  - ask: A jet ski of mass $300\ \text{kg}$ starts from rest. Its engine provides a driving force of $900\ \text{N}$ against water resistance of $300\ \text{N}$. Calculate the distance it travels in the first $6.0\ \text{s}$.
    grade: excellence
    working:
      - math: F_{net} = F_{drive} - F_{water} = 900 - 300 = 600\ \text{N}
      - math: a = \frac{F_{net}}{m} = \frac{600}{300} = 2.0\ \text{m s}^{-2}
        note: The acceleration found from the net force is what A1's equations of motion need next.
      - math: d = v_it + \frac{1}{2}at^2 = 0 + \frac{1}{2} \times 2.0 \times 6.0^2
        note: Starting from rest, and the time given directly, so this is the equation that omits final velocity.
      - math: d = 36\ \text{m}
```

---

## Summary

Any group of forces acting on one object reduces to a single net force, $F_{net}$: tip to tail in general, by Pythagoras and the tangent ratio when two are perpendicular, and by addition and subtraction alone when they share a line. A force splits into components the same way a velocity does, $F\cos\theta$ and $F\sin\theta$, which is how a force at an angle joins forces already lying along an axis. $F_{net} = ma$ turns that net force into an acceleration — the resource sheet's $F = ma$, with the sum made explicit. Weight, $F_w = mg$, and friction, opposing whichever way an object slides, are two forces nearly every diagram needs, alongside whatever pushes or pulls the object on purpose.

Where the net force works out to zero, nothing here changes — B2 studies that balance directly, for forces and for the torques they exert about a pivot. Where it does not, the acceleration found from $F_{net} = ma$ is exactly the acceleration A1's four equations use — the same quantity, arrived at from force rather than given outright.
