# B1—Force and acceleration

---

Module A described how something moves without asking why: distance, velocity and acceleration, related by four equations that never mention force. A force is the push or pull that changes an object's motion, and $F = ma$ from the resource sheet connects force to motion. A2 split a launch velocity into horizontal and vertical components with $v\cos\theta$ and $v\sin\theta$. A force is a vector in the same sense, and splits the same way. Several forces on one object add as vectors to a single net force. That net force is the one $F = ma$ uses.

---

## Adding forces

A force has a size and a direction, so two forces on the same object add the way any two vectors do: tip to tail. Draw the first force. Draw the second from the tip of the first. The order does not matter. The resultant runs from the tail of the first to the tip of the last. This resultant is the net force: the single force with the same effect on the object as all the forces together.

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
    note: The current pushes the boat sideways with a force of $600\ \text{N}$, drawn from the tip of the first force. Forces add tip to tail, in either order.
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
    note: The two forces are perpendicular, so the resultant is the hypotenuse of a right triangle. Its magnitude follows from Pythagoras' theorem.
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

Two forces at any angle reduce to a single net force this way. Where they are perpendicular, Pythagoras and the tangent ratio give it directly. Either way, the net force is the one $F = ma$ needs once acceleration enters.

---

## Components of a force

A force can also be split, the reverse of adding. A single force at an angle becomes two forces along two perpendicular directions. Together the two have the same effect as the original force. The split uses the same ratios A2 used for a launch velocity. The component along the reference direction is $F\cos\theta$. The component perpendicular to it is $F\sin\theta$. Here $\theta$ is the angle between the force and the reference direction.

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
    note: The horizontal and vertical components are the legs of a right triangle. The force is the hypotenuse.
  - math: F\cos 30^\circ = 200 \times \cos 30^\circ = 173\ \text{N}
    note: The horizontal component uses cosine, because the angle is measured from the horizontal. This is the rule A2 used for a launch velocity.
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

Components let a force at an angle combine with forces that already lie along an axis. A rope pulling at an angle can then add to a friction force that acts only along the ground.

---

## Net force and $F = ma$

Forces along the same line combine by addition alone. Forces pushing the same way add. A force pushing the opposite way subtracts. The result is the net force, the same vector sum as tip-to-tail addition, made simple because every force lies on one line. When the net force is zero, the forces are balanced and the object's motion does not change. B2 studies that case. When the net force is not zero, the object accelerates. The resource sheet writes this as $F = ma$. Several forces are usually involved, so this lesson writes the net force as $F_{net}$, and $F_{net} = ma$.

A force diagram usually draws every force from the object itself, not tip to tail. The construction that finds the resultant is a separate step from the diagram of what acts.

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
    note: The trailer's wheels resist the motion with $400\ \text{N}$, acting the opposite way. Drawn from the same point, opposing forces are easy to compare.
  - math: F_{net} = 2400 - 400 = 2000\ \text{N}
    note: Forces along the same line combine by addition alone. The one opposing the motion subtracts.
  - math: a = \frac{F_{net}}{m} = \frac{2000}{800} = 2.5\ \text{m s}^{-2}
    note: The net force accelerates the whole trailer, so the mass is the total being towed.
```

```figure
caption: Two perpendicular forces, one acceleration
steps:
  - math: F_{net} = \sqrt{3000^2 + 4000^2} = 5000\ \text{N}
    note: Two tugboats tow a barge of mass $5000\ \text{kg}$. One pulls with $3000\ \text{N}$. The other, perpendicular to the first, pulls with $4000\ \text{N}$. The two forces act on the barge as a single resultant.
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
  - ask: Two ropes pull a canoe out of the water, perpendicular to each other. One pulls along the sand with $50\ \text{N}$, the other up the bank with $120\ \text{N}$. The canoe and trailer have a combined mass of $65\ \text{kg}$. Calculate the acceleration.
    grade: merit
    working:
      - math: F_{net} = \sqrt{F_1^2 + F_2^2} = \sqrt{50^2 + 120^2} = 130\ \text{N}
      - math: a = \frac{F_{net}}{m} = \frac{130}{65} = 2.0\ \text{m s}^{-2}
```

---

## Weight

Gravity pulls every object near Earth's surface downward with a force called weight: $F_w = mg$, where $g = 9.8\ \text{m s}^{-2}$ is given on every paper. Weight is a force, in newtons. Mass is the amount of matter in the object, in kilograms. The two are proportional, not the same quantity. A question that gives one does not give the other.

```figure
caption: Weight and mass
steps:
  - math: F_w = mg = 12 \times 9.8 = 120\ \text{N}
    note: Weight is the pull of gravity on a $12\ \text{kg}$ crate. Mass is a property of the crate. Weight is the force gravity exerts on that mass. A beam balance measures one, a spring scale the other.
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
    note: While the crate sits on the table, the table pushes up with a support force. The two vertical forces are equal and opposite. B2 studies that balance in general.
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
        note: Rearranged, because weight is given and mass is wanted.
```

Include weight whenever you sum the forces on an object. It is often the only vertical force, and a support force of the same size balances it while the object rests on its support.

---

## Friction

Friction is the force between two surfaces in contact that resists sliding. It acts along the surface and opposes the direction of sliding, or the direction the object would slide if it is not yet moving. Nothing on the resource sheet gives its size directly. Find friction the way you find any unknown force: rearrange $F_{net} = ma$ once every other force and the acceleration are known.

```figure
caption: Friction from the net force
steps:
  - math: F_{net} = ma = 25 \times 2.0 = 50\ \text{N}
    note: A rope pulls a kayak of mass $25\ \text{kg}$ up a boat ramp with $150\ \text{N}$, and the kayak accelerates at $2.0\ \text{m s}^{-2}$. This is the net force needed for that acceleration. Friction has not entered yet.
  - math: F_{net} = F - F_f \quad\Rightarrow\quad F_f = F - F_{net}
    note: Friction is one more force in the sum. It opposes the motion, so it subtracts from the tow force to leave the net force above.
  - math: F_f = 150 - 50 = 100\ \text{N}
```

```practice
caption: finding friction
questions:
  - ask: A crate slides to the right across a rough floor. State the direction friction acts on the crate.
    grade: achieved
    working:
      - note: Friction opposes the sliding, so it acts to the left, opposite to the crate's motion.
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
  - ask: State the difference between the mass of an object and its weight, and give the unit of each.
    grade: achieved
    working:
      - note: Mass is the amount of matter in the object, in kilograms. It is the same wherever the object is.
      - note: Weight is the force gravity exerts on that mass, $F_w = mg$, in newtons. It is proportional to the mass, not the same quantity.
  - ask: Two tractors pull a stuck ute out of mud with ropes at right angles. One pulls with $900\ \text{N}$, the other with $1200\ \text{N}$. Calculate the magnitude of the resultant force.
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
  - ask: A crate is pushed across a floor at a constant velocity. State the net force on the crate, and explain what this says about the size of the push compared with the friction.
    grade: merit
    working:
      - note: The velocity is constant, so the acceleration is zero. By $F = ma$ the net force is zero.
      - note: Along the floor, only the push and friction act on the crate, in opposite directions.
      - note: Two opposing forces sum to zero only when they are equal in size, so the push equals the friction.
  - ask: A quad bike tows an empty trailer, then tows the same trailer fully loaded, with the same tow force each time. Use $F = ma$ to explain why the loaded trailer accelerates less.
    grade: merit
    working:
      - math: F = ma \quad\Rightarrow\quad a = \dfrac{F_{net}}{m}
        note: The same net force acts on both trailers, so the acceleration depends only on the mass.
      - note: The loaded trailer has the larger mass, so the same force divided by a larger mass gives a smaller acceleration.
  - ask: Two people pull a dinghy out of the water with ropes at right angles. One pulls with $100\ \text{N}$ along the sand, the other with $240\ \text{N}$ up the bank. The dinghy and trailer have a combined mass of $130\ \text{kg}$. Calculate the dinghy's acceleration.
    grade: merit
    working:
      - math: F_{net} = \sqrt{F_1^2 + F_2^2} = \sqrt{100^2 + 240^2}
        note: The two pulls are perpendicular, so Pythagoras' theorem gives the resultant. The acceleration needs it first.
      - math: F_{net} = 260\ \text{N}
      - math: a = \frac{F_{net}}{m} = \frac{260}{130} = 2.0\ \text{m s}^{-2}
  - ask: A lift cage of mass $900\ \text{kg}$ accelerates upward at $1.2\ \text{m s}^{-2}$. Calculate the tension in the supporting cable.
    grade: excellence
    working:
      - math: F_w = mg = 900 \times 9.8 = 8820\ \text{N}
        note: Find the weight first. Both the weight and the tension act on the cage.
      - math: F_{net} = ma = 900 \times 1.2 = 1080\ \text{N}
      - math: F_{net} = F_T - F_w \quad\Rightarrow\quad F_T = F_{net} + F_w
        note: The tension acts upward and the weight downward. The tension must supply the net force and also balance the weight.
      - math: F_T = 1080 + 8820 = 9900\ \text{N}
  - ask: A jet ski of mass $300\ \text{kg}$ starts from rest. Its engine provides a driving force of $900\ \text{N}$ against water resistance of $300\ \text{N}$. Calculate the distance it travels in the first $6.0\ \text{s}$.
    grade: excellence
    working:
      - math: F_{net} = F_{drive} - F_{water} = 900 - 300 = 600\ \text{N}
      - math: a = \frac{F_{net}}{m} = \frac{600}{300} = 2.0\ \text{m s}^{-2}
        note: A1's equations of motion need this acceleration next.
      - math: d = v_it + \frac{1}{2}at^2 = 0 + \frac{1}{2} \times 2.0 \times 6.0^2
        note: The jet ski starts from rest and the time is given, so use the equation that omits final velocity.
      - math: d = 36\ \text{m}
```

---

## Summary

Any group of forces on one object reduces to a single net force $F_{net}$. Add them tip to tail in general, by Pythagoras and the tangent ratio when two are perpendicular, and by addition and subtraction alone when they share a line. A force splits into components $F\cos\theta$ and $F\sin\theta$ the same way a velocity does. That is how a force at an angle joins forces that already lie along an axis. $F_{net} = ma$ turns the net force into an acceleration. It is the resource sheet's $F = ma$ with the sum made explicit. Weight, $F_w = mg$, and friction, which opposes sliding, appear in nearly every diagram, alongside whatever pushes or pulls the object on purpose.

Where the net force is zero, nothing here changes. B2 studies that balance directly, for forces and for the torques they exert about a pivot. Where the net force is not zero, the acceleration from $F_{net} = ma$ is the acceleration A1's four equations use. It is the same quantity, found from force instead of given.
