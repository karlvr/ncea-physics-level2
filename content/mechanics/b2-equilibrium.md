# B2—Equilibrium

---

B1 left one case aside: forces that sum to a net force of zero, where nothing about an object's motion changes. Equilibrium is that case studied directly — an object at rest stays at rest, and an object moving at a constant velocity keeps moving that way, for as long as the forces on it continue to balance.

Balance alone is not the whole condition. A set of forces can sum to zero and still turn the object they act on, if the forces do not act through the same point — a seesaw can carry the right total weight and still tip, if that weight is not shared between its two sides correctly. That turning effect is a torque, and an object is in equilibrium only when both conditions hold: the forces balance, and the torques about any point balance too.

---

## Balanced forces

B1's crate on a table already showed this balance: weight pulling down, a support force pushing up, equal in size because the crate's motion was not changing. Equilibrium extends that idea to any number of forces acting along one line, not only two, and to motion as well as rest — an object moving at a constant velocity has a net force of zero just as one sitting still does.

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
    note: A tyre swing hangs motionless from two vertical ropes tied to the same branch. The tyre and rider together weigh $650\ \text{N}$. One rope is measured, with a spring scale, to be pulling upward with $250\ \text{N}$.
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
    note: The two tensions act upward and the weight acts downward — equilibrium sets the two sides equal.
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

Where only one force on an object is unknown, balancing the forces finds it directly. A beam resting on two supports has two unknown forces at once — the forces balancing is one equation for two unknowns, not enough by itself to find either.

---

## Torque

A force can leave an object's net force at zero and still make it turn. Push a door far from its hinges and it swings easily; push it with the same force close to the hinges and it barely moves — the force is identical, but its effect on the door is not. That turning effect is torque, $\tau$, and it depends on both the size of the force and how far from the pivot it acts: $\tau = Fd$, where $d$ is the perpendicular distance from the pivot to the line along which the force acts. On a horizontal beam carrying only vertical forces — every example in this lesson — that perpendicular distance is simply the distance measured along the beam.

Where several forces act on one object, some may turn it clockwise about a chosen pivot and others anticlockwise. The object stays still only when the two turning effects are equal — one side of the pivot compared against the other, the same simplification B1 used for forces sharing a line.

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
    note: A second student weighing $300\ \text{N}$ sits on the other side, at a distance not yet known. The seesaw stays level, so the torques the two students produce about the pivot must be equal.
  - math: \tau = Fd = 400 \times 0.90 = 360\ \text{N m}
    note: The first student's torque about the pivot. The seesaw is horizontal and the weight acts straight down, so the perpendicular distance from the pivot is just the distance measured along the seesaw.
  - math: 300 \times d = 360
    note: The second student's torque must equal the first, for the seesaw not to turn.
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

Torque can be taken about any point on an object in equilibrium, not only its physical pivot — if the object is not turning about one point, it is not turning about any other either. That freedom matters once more than one force is unknown: choosing the point where an unknown force acts removes it from the equation, because its perpendicular distance from that point is zero, whatever the force turns out to be.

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
    note: Taking torques about support A removes it from the equation — its perpendicular distance from A is zero, whatever its size.
  - math: F_B \times 4.0 = 200 \times 2.0 + 600 \times 1.0
    note: The plank's weight and the person's weight both turn the plank clockwise about A; the support force at B turns it anticlockwise. The plank does not turn, so the two sides balance.
  - math: F_B \times 4.0 = 1000 \quad\Rightarrow\quad F_B = 250\ \text{N}
  - math: F_A + F_B = 200 + 600 = 800\ \text{N}
    note: The two support forces are the only upward forces, and together they carry the whole weight resting on the plank.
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

An object is in equilibrium only when both conditions hold together: the forces acting on it sum to zero, and the torques they produce about any point sum to zero as well. A beam can satisfy one and fail the other — carrying the right total weight between its supports, but tipping because the supports are not sharing it in the right proportion — so an equilibrium problem is checked, and solved, against both at once.

---

## Practice

```practice
questions:
  - ask: A tramp bag hangs motionless from two vertical ropes tied to the same tree branch. The bag and its contents weigh $480\ \text{N}$ in total. One rope is measured, with a spring scale, to be pulling upward with $310\ \text{N}$. Calculate the tension in the second rope.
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
  - ask: State the two conditions necessary for an object to be in equilibrium.
    grade: achieved
    from: "2024"
    working:
      - note: The forces acting on the object sum to a net force of zero.
      - note: The torques the forces produce, taken about any point, sum to zero as well — the clockwise torques equal the anticlockwise torques.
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
  - ask: A tramper slings a food-storage pole, mass $1.0\ \text{kg}$ and $0.60\ \text{m}$ long, between two ropes tied to each end, to keep food out of reach of possums and kea overnight. A $0.50\ \text{kg}$ bag hangs $0.20\ \text{m}$ from the left rope, and a $2.0\ \text{kg}$ bag hangs $0.45\ \text{m}$ from the left rope. Each rope can safely provide a maximum tension of $15\ \text{N}$. Decide whether the left rope can hold the loaded pole.
    grade: excellence
    from: "2024"
    working:
      - math: F_w = mg
      - math: F_{pole} = 1.0 \times 9.8 = 9.8\ \text{N} \qquad F_{bag1} = 0.50 \times 9.8 = 4.9\ \text{N} \qquad F_{bag2} = 2.0 \times 9.8 = 19.6\ \text{N}
        note: Each weight has to be found from its mass before any torque can be calculated.
      - math: \tau_{clockwise} = \tau_{anticlockwise}
      - math: T_{left} \times 0.60 = 9.8 \times 0.30 + 4.9 \times 0.40 + 19.6 \times 0.15
        note: Torques about the right rope. The pole's weight acts at its centre, $0.30\ \text{m}$ from each rope; each bag's distance from the right rope is $0.60\ \text{m}$ minus its distance from the left rope.
      - math: T_{left} \times 0.60 = 7.84 \quad\Rightarrow\quad T_{left} = 13\ \text{N}
      - note: $13\ \text{N}$ is under the rope's maximum of $15\ \text{N}$, so the left rope can hold the loaded pole.
  - ask: A $4.0\ \text{m}$ plank of negligible weight rests on two trestles, one at each end. A $320\ \text{N}$ sack is placed so that support A carries three times the force that support B carries. Calculate how far from support A the sack must be placed.
    grade: excellence
    working:
      - math: F_A = 3F_B \qquad F_A + F_B = 320\ \text{N}
        note: Two facts about the two unknown support forces, before either torque is considered.
      - math: 4F_B = 320 \quad\Rightarrow\quad F_B = 80\ \text{N} \qquad F_A = 240\ \text{N}
      - math: \tau_{clockwise} = \tau_{anticlockwise}
      - math: F_B \times 4.0 = 320 \times d
        note: Torques about support A.
      - math: 80 \times 4.0 = 320 \quad\Rightarrow\quad d = 1.0\ \text{m}
```

---

## Summary

Equilibrium is two conditions holding together: the forces acting on an object sum to zero, and the torques they produce about any point sum to zero as well. Where forces act along one line — up against down, or clockwise against anticlockwise — each condition reduces to one side of the balance equalling the other, the same simplification B1 used for a net force.

The torque of a force is $\tau = Fd$, $d$ the perpendicular distance from the pivot to the line the force acts along — measured directly along a horizontal beam carrying only vertical forces, the case this lesson has used throughout. Torque can be taken about any point on an object that is not turning, and choosing it at an unknown force removes that force from the equation — which is what turns a beam on two supports, with two unknown forces, into two equations solved one at a time.

The next lesson leaves this balance behind. Circular motion holds an object's speed constant while a net force acts on it throughout — never zero, always redirected toward the centre of the circle.
