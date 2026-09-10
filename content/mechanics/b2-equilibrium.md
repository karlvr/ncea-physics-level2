# B2—Equilibrium

---

B1 left one case aside: forces that add to a net force of zero, so that an object's motion does not change. That case is equilibrium. An object in equilibrium stays at rest, or keeps moving at a constant velocity. This lesson gives the two conditions for equilibrium. The first is that the forces balance. The second is that the turning effects of the forces, the torques, balance too. The lesson ends with a beam on two supports, where both conditions are needed to find the two support forces.

---

## Balanced forces

The forces on an object are balanced when they add to a net force of zero. A crate on a table shows the simplest case. Its weight pulls down and the table's support force pushes up. The crate does not move, so the two forces are equal in size and opposite in direction. The same balance holds for any number of forces along one line. The forces that push one way add to the same total as the forces that push the other way. The balance also holds for an object that moves at a constant velocity. Its velocity does not change, so its acceleration is zero. By $F = ma$ the net force on it is zero, the same as for an object at rest.

```figure
caption: Two ropes supporting a tyre swing
steps:
  - graph:
      domain: [-60, 60]
      range: [-700, 300]
      segments:
        - from: [0, 0]
          to: [0, -650]
          arrow: true
          label: weight, 650 N
        - from: [-30, 0]
          to: [-30, 250]
          arrow: true
          label: tension, 250 N
    note: A tyre swing hangs still from two vertical ropes tied to the same branch. The tyre and rider together weigh $650\ \text{N}$. A spring scale shows one rope pulls upward with $250\ \text{N}$.
  - graph:
      domain: [-60, 60]
      range: [-700, 300]
      segments:
        - from: [0, 0]
          to: [0, -650]
          arrow: true
          label: weight, 650 N
        - from: [-30, 0]
          to: [-30, 250]
          arrow: true
          label: tension, 250 N
        - from: [30, 0]
          to: [30, 250]
          arrow: true
          label: second rope
    note: The second rope also pulls upward, with a tension not yet known. The tyre stays still, so the upward forces together equal the downward weight.
  - math: T_1 + T_2 = F_w
    note: The two tensions act upward and the weight acts downward. Equilibrium sets the two sides equal.
  - math: 250 + T_2 = 650
  - math: T_2 = 400\ \text{N}
```

```practice
caption: balancing vertical forces
questions:
  - ask: A shop sign hangs motionless from two vertical chains. The chains are measured to pull upward with $180\ \text{N}$ and $220\ \text{N}$. Calculate the weight of the sign.
    grade: achieved
    working:
      - math: F_w = T_1 + T_2
        note: The sign hangs motionless, so the two chain tensions together balance its weight.
      - math: F_w = 180 + 220
      - math: F_w = 400\ \text{N}
  - ask: A parcel weighing $45\ \text{N}$ hangs at rest from a spring balance, while a child pulls down on it with a steady force of $6.0\ \text{N}$. Calculate the reading on the spring balance.
    grade: achieved
    working:
      - math: T = F_w + F_{child}
      - math: T = 45 + 6.0
      - math: T = 51\ \text{N}
  - ask: A hammock of total weight $420\ \text{N}$ hangs between two trees, held by a rope at each end. One rope is measured to provide $260\ \text{N}$ of tension. Calculate the tension in the second rope.
    grade: merit
    working:
      - math: T_1 + T_2 = F_w
        note: The two ropes carry the weight between them.
      - math: 260 + T_2 = 420
      - math: T_2 = 160\ \text{N}
```

In a question, write the upward forces on one side and the downward forces on the other, and set the two sides equal. Where only one force is unknown, this equation finds it directly. A beam on two supports has two unknown support forces at once. Balanced forces give one equation with two unknowns, which is not enough to find either. The second condition of equilibrium supplies the second equation.

---

## Torque

Torque is the turning effect of a force. A force can leave an object's net force at zero and still make the object turn about a point. Push a door far from its hinges, and it swings easily. Push it with the same force close to the hinges, and it barely moves. The force is the same, but its turning effect is not. The torque $\tau$ depends on two things: the size of the force $F$, and the perpendicular distance $d$ from the pivot to the line along which the force acts. The resource sheet prints the relationship as $\tau = Fd$. The unit of torque is the newton metre, $\text{N m}$. A larger force gives a larger torque. The same force further from the pivot also gives a larger torque. Every example in this lesson is a horizontal beam with only vertical forces. There, the perpendicular distance is the distance measured along the beam from the pivot to the force.

Where several forces act on one object, each force has a torque about a chosen pivot. Some torques turn the object clockwise and others anticlockwise. The object does not turn only when the total clockwise torque equals the total anticlockwise torque. This is the second condition of equilibrium. In a question, add the clockwise torques on one side and the anticlockwise torques on the other, and set the two sides equal, the same way as for forces along one line.

```figure
caption: Balancing a seesaw
steps:
  - graph:
      domain: [-2.3, 2.3]
      range: [-450, 60]
      segments:
        - from: [-2.0, 0]
          to: [2.0, 0]
        - from: [-0.9, 0]
          to: [-0.9, -400]
          arrow: true
          label: 400 N
      points:
        - at: [0, 0]
          label: pivot
    note: A seesaw pivots at its centre. A student weighing $400\ \text{N}$ sits $0.90\ \text{m}$ from the pivot, on the left.
  - graph:
      domain: [-2.3, 2.3]
      range: [-450, 60]
      segments:
        - from: [-2.0, 0]
          to: [2.0, 0]
        - from: [-0.9, 0]
          to: [-0.9, -400]
          arrow: true
          label: 400 N
        - from: [1.5, 0]
          to: [1.5, -300]
          arrow: true
          label: 300 N
      points:
        - at: [0, 0]
          label: pivot
    note: A second student weighing $300\ \text{N}$ sits on the other side, at a distance not yet known. The seesaw stays level, so the two students' torques about the pivot are equal.
  - math: \tau = Fd = 400 \times 0.90 = 360\ \text{N m}
    note: The first student's torque about the pivot. The seesaw is horizontal and the weight acts straight down, so the perpendicular distance is the distance along the seesaw.
  - math: 300 \times d = 360
    note: The second student's torque must equal the first, or the seesaw turns.
  - math: d = 1.2\ \text{m}
```

```practice
caption: torque about a pivot
questions:
  - ask: A mechanic pushes on a wrench with a force of $60\ \text{N}$, perpendicular to the wrench, at a distance of $0.20\ \text{m}$ from the bolt it turns. Calculate the torque produced.
    grade: achieved
    working:
      - math: \tau = Fd = 60 \times 0.20
      - math: \tau = 12\ \text{N m}
  - ask: A plank seesaw pivots at its centre. A sack of feed weighing $350\ \text{N}$ sits $1.0\ \text{m}$ from the pivot. Calculate how far from the pivot, on the other side, a sack weighing $500\ \text{N}$ must sit to balance it.
    grade: merit
    working:
      - math: \tau_{clockwise} = \tau_{anticlockwise}
        note: The seesaw balances, so the torques about the pivot are equal.
      - math: \tau = Fd = 350 \times 1.0 = 350\ \text{N m}
      - math: 500 \times d = 350
      - math: d = 0.70\ \text{m}
  - ask: A farmer uses a steel bar $1.80\ \text{m}$ long as a lever to shift a stuck fence post, resting the bar over a wooden block $0.20\ \text{m}$ from the post. The post resists with a force of $800\ \text{N}$. Calculate the force the farmer must apply at the far end of the bar.
    grade: merit
    working:
      - math: \tau_{clockwise} = \tau_{anticlockwise}
      - math: \tau_{post} = Fd = 800 \times 0.20 = 160\ \text{N m}
        note: The post's torque about the block.
      - math: F \times 1.60 = 160
        note: The far end is $1.80 - 0.20 = 1.60\ \text{m}$ from the block.
      - math: F = 100\ \text{N}
```

Torques can be taken about any point on an object in equilibrium, not only its physical pivot. An object that is not turning about one point is not turning about any other point. So the torques balance about every point. This choice matters when more than one force is unknown. Take torques about the point where one unknown force acts. That force's perpendicular distance from the point is zero, so its torque is zero whatever its size. The force leaves the equation, and the other unknown force can be found on its own.

```figure
caption: A plank on two supports
steps:
  - graph:
      domain: [-0.4, 4.4]
      range: [-650, 220]
      segments:
        - from: [0, 0]
          to: [4.0, 0]
        - from: [0, 0]
          to: [0, 180]
          arrow: true
          label: support force A
        - from: [4.0, 0]
          to: [4.0, 180]
          arrow: true
          label: support force B
    note: A plank rests on two trestles, $4.0\ \text{m}$ apart, one at each end. The size of each support force is not yet known.
  - graph:
      domain: [-0.4, 4.4]
      range: [-650, 220]
      segments:
        - from: [0, 0]
          to: [4.0, 0]
        - from: [0, 0]
          to: [0, 180]
          arrow: true
          label: support force A
        - from: [4.0, 0]
          to: [4.0, 180]
          arrow: true
          label: support force B
        - from: [2.0, 0]
          to: [2.0, -200]
          arrow: true
          label: plank weight, 200 N
        - from: [1.0, 0]
          to: [1.0, -600]
          arrow: true
          label: person, 600 N
    note: The plank is uniform, so its own weight acts at its centre. A person weighing $600\ \text{N}$ stands $1.0\ \text{m}$ from support A.
  - math: F_A \times 0 = 0\ \text{N m}
    note: Torques about support A remove that force from the equation. Its perpendicular distance from A is zero, whatever its size.
  - math: F_B \times 4.0 = 200 \times 2.0 + 600 \times 1.0
    note: The plank's weight and the person's weight both turn the plank clockwise about A. The support force at B turns it anticlockwise. The plank does not turn, so the two sides balance.
  - math: F_B \times 4.0 = 1000 \quad\Rightarrow\quad F_B = 250\ \text{N}
  - math: F_A + F_B = 200 + 600 = 800\ \text{N}
    note: The two support forces are the only upward forces. Together they carry the whole weight on the plank.
  - math: F_A = 800 - 250 = 550\ \text{N}
```

```practice
caption: beams on two supports
questions:
  - ask: A $5.0\ \text{m}$ beam of negligible weight rests on two supports, one at each end. A parcel weighing $900\ \text{N}$ sits $2.0\ \text{m}$ from the left support. Calculate the size of each support force.
    grade: merit
    working:
      - math: \tau_{clockwise} = \tau_{anticlockwise}
      - math: F_{right} \times 5.0 = 900 \times 2.0
        note: Torques about the left support remove it from the equation.
      - math: F_{right} \times 5.0 = 1800 \quad\Rightarrow\quad F_{right} = 360\ \text{N}
      - math: F_{up} = F_{down} \quad\Rightarrow\quad F_{left} = 900 - 360
        note: The second condition of equilibrium, now that one support force is known.
      - math: F_{left} = 540\ \text{N}
  - ask: A $3.0\ \text{m}$ plank of negligible weight rests on two trestles, support A and support B, one at each end. A load positioned along the plank makes support A carry $300\ \text{N}$ and support B carry $150\ \text{N}$. Calculate how far the load is from support A.
    grade: merit
    working:
      - math: F_B \times 3.0 = F_{load} \times d
        note: Torques about support A, where the load's weight is the only other force with a torque.
      - math: 150 \times 3.0 = 450 \times d
        note: The load's weight is the sum of the two support forces, $300 + 150\ \text{N}$.
      - math: d = 1.0\ \text{m}
```

An object is in equilibrium only when both conditions hold. The forces on it add to zero, and the torques about any point add to zero. A beam can meet one condition and fail the other. Its two supports can carry the right total weight and the beam can still tip, because the supports do not share the weight in the right proportion. For a beam with two unknown support forces, take torques about one support to find the other support force. Then balance the upward and downward forces to find the first.

---

## Practice

```practice
questions:
  - ask: A tramp bag hangs still from two vertical ropes tied to the same tree branch. The bag and its contents weigh $480\ \text{N}$ in total. A spring scale shows one rope pulls upward with $310\ \text{N}$. Calculate the tension in the second rope.
    grade: achieved
    working:
      - math: T_1 + T_2 = F_w
      - math: 310 + T_2 = 480
      - math: T_2 = 170\ \text{N}
  - ask: A cyclist applies a force of $400\ \text{N}$ to a pedal, perpendicular to the crank, which is $0.15\ \text{m}$ long. Calculate the torque produced.
    grade: achieved
    working:
      - math: \tau = Fd = 400 \times 0.15
      - math: \tau = 60\ \text{N m}
  - ask: Explain why a door is easier to open by pushing at its handle than by pushing with the same force close to its hinges.
    grade: achieved
    working:
      - math: \tau = Fd
        note: The turning effect of a force depends on its size and on its perpendicular distance from the pivot.
      - note: The hinges are the pivot. The handle is further from them than a point near the hinges, so the same force produces a larger torque at the handle, and the door turns more easily.
  - ask: State the two conditions necessary for an object to be in equilibrium.
    grade: achieved
    from: "2024"
    working:
      - note: The forces acting on the object sum to a net force of zero.
      - note: The torques of the forces about any point sum to zero. The clockwise torques equal the anticlockwise torques.
  - ask: A seesaw pivots at its centre. A boy weighing $380\ \text{N}$ sits $1.5\ \text{m}$ from the pivot. Calculate the weight of a girl who balances the seesaw sitting $1.9\ \text{m}$ from the pivot on the other side.
    grade: merit
    working:
      - math: \tau_{clockwise} = \tau_{anticlockwise}
      - math: \tau_{boy} = Fd = 380 \times 1.5 = 570\ \text{N m}
      - math: F_{girl} \times 1.9 = 570
      - math: F_{girl} = 300\ \text{N}
  - ask: A wheelbarrow carries a $900\ \text{N}$ pile of firewood, positioned $0.40\ \text{m}$ from the wheel. The wheel acts as the pivot, and the handles are lifted $1.20\ \text{m}$ from the wheel. Calculate the minimum force needed at the handles to lift the load.
    grade: merit
    working:
      - math: \tau_{clockwise} = \tau_{anticlockwise}
      - math: F \times 1.20 = 900 \times 0.40
      - math: F \times 1.20 = 360 \quad\Rightarrow\quad F = 300\ \text{N}
  - ask: Two rugby players sit on a uniform bench weighing $600\ \text{N}$ and $3.0\ \text{m}$ long, supported at each end by legs A and B. A player weighing $640\ \text{N}$ sits $0.50\ \text{m}$ from support A, and a player weighing $760\ \text{N}$ sits $2.5\ \text{m}$ from support A. Calculate the support forces at A and B.
    grade: merit
    from: "2023"
    working:
      - math: \tau_{clockwise} = \tau_{anticlockwise}
      - math: F_B \times 3.0 = 600 \times 1.5 + 640 \times 0.50 + 760 \times 2.5
        note: Torques about support A. The bench is uniform, so its weight acts at its centre, $1.5\ \text{m}$ from A.
      - math: F_B \times 3.0 = 3120 \quad\Rightarrow\quad F_B = 1040\ \text{N}
      - math: F_{up} = F_{down} \quad\Rightarrow\quad F_A + F_B = 600 + 640 + 760 = 2000\ \text{N}
      - math: F_A = 2000 - 1040 = 960\ \text{N}
  - ask: A plank rests on two supports and carries a load. The two support forces together equal the total weight on the plank, yet the plank tips. State which condition of equilibrium has failed, and explain.
    grade: merit
    working:
      - note: The forces balance, so the first condition holds. The plank does not accelerate up or down.
      - note: The torques about a point do not balance. The weight is not shared between the supports in the proportion the load's position requires, so the clockwise torque exceeds the anticlockwise torque, or the reverse.
      - note: Equilibrium needs both conditions at once. A net torque turns the plank even though the net force is zero.
  - ask: A beam rests on two supports, A and B, and both support forces are unknown. Explain why taking torques about support A finds the force at support B directly.
    grade: merit
    working:
      - note: A beam that is not turning is not turning about any point, so torques may be taken about support A even though it is not a physical pivot.
      - note: The force at A acts at that point, so its perpendicular distance from A is zero and its torque is zero, whatever its size. It leaves the equation.
      - note: The only unknown torque left is the one from support B, so the torque balance gives the force at B on its own.
  - ask: A tramper slings a food-storage pole, mass $1.0\ \text{kg}$ and $0.60\ \text{m}$ long, between two ropes tied to each end, to keep food out of reach of possums and kea overnight. A $0.50\ \text{kg}$ bag hangs $0.20\ \text{m}$ from the left rope, and a $2.0\ \text{kg}$ bag hangs $0.45\ \text{m}$ from the left rope. Each rope can safely provide a maximum tension of $15\ \text{N}$. Decide whether the left rope can hold the loaded pole.
    grade: excellence
    from: "2024"
    working:
      - math: F_w = mg
      - math: F_{pole} = 1.0 \times 9.8 = 9.8\ \text{N} \qquad F_{bag1} = 0.50 \times 9.8 = 4.9\ \text{N} \qquad F_{bag2} = 2.0 \times 9.8 = 19.6\ \text{N}
        note: Find each weight from its mass before you calculate any torque.
      - math: \tau_{clockwise} = \tau_{anticlockwise}
      - math: T_{left} \times 0.60 = 9.8 \times 0.30 + 4.9 \times 0.40 + 19.6 \times 0.15
        note: Torques about the right rope. The pole's weight acts at its centre, $0.30\ \text{m}$ from each rope. Each bag's distance from the right rope is $0.60\ \text{m}$ minus its distance from the left rope.
      - math: T_{left} \times 0.60 = 7.84 \quad\Rightarrow\quad T_{left} = 13\ \text{N}
      - note: $13\ \text{N}$ is under the rope's maximum of $15\ \text{N}$, so the left rope can hold the loaded pole.
  - ask: A $4.0\ \text{m}$ plank of negligible weight rests on two trestles, one at each end. A $320\ \text{N}$ sack is placed so that support A carries three times the force that support B carries. Calculate how far from support A the sack must be placed.
    grade: excellence
    working:
      - math: F_A = 3F_B \qquad F_A + F_B = 320\ \text{N}
        note: Two facts about the two unknown support forces, before any torque.
      - math: 4F_B = 320 \quad\Rightarrow\quad F_B = 80\ \text{N} \qquad F_A = 240\ \text{N}
      - math: \tau_{clockwise} = \tau_{anticlockwise}
      - math: F_B \times 4.0 = 320 \times d
        note: Torques about support A.
      - math: 80 \times 4.0 = 320 \quad\Rightarrow\quad d = 1.0\ \text{m}
```

---

## Summary

An object is in equilibrium when its motion does not change. It stays at rest, or it keeps a constant velocity. Equilibrium needs two conditions together. The forces on the object add to zero, and the torques about any point add to zero. Where the forces act along one line, each condition reduces to one side equalling the other: upward forces equal downward forces, and clockwise torques equal anticlockwise torques.

The torque of a force is its turning effect about a pivot, $\tau = Fd$, where $d$ is the perpendicular distance from the pivot to the line of the force. On a horizontal beam with only vertical forces, $d$ is measured along the beam. Torques can be taken about any point on an object that is not turning. Take them about the point where an unknown force acts, and that force leaves the equation. A beam on two supports, with two unknown forces, then gives two equations. The torque balance about one support finds the other support force. The force balance then finds the first.

The next lesson leaves this balance. In circular motion an object's speed stays constant while a net force acts on it throughout. The net force is never zero, and always points toward the centre of the circle.
