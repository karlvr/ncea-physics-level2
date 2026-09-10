# B4—Springs

---

Every force so far in this module has a fixed size for the situation. A weight is $mg$ wherever the object sits. A centripetal force is whatever the situation supplies, with size $F_c = \dfrac{mv^2}{r}$. A spring's force is different. The more the spring is stretched or compressed, the larger its force. The force always acts to return the spring to its natural length. This lesson finds the relationship between the force and the extension, finds the stiffness of a spring from a graph, and names the area under that graph. The lesson on work and energy uses that area later.

---

## The force–extension relationship

The natural length of a spring is its length when no force acts on it. The **extension** $x$ of a spring is how far it is stretched beyond its natural length. For a compressed spring, the extension is how far the spring is pushed short of its natural length. A stretched or compressed spring exerts a force. The force is directly proportional to the extension. Double the extension, and the force doubles.

$$F = -kx$$

The constant $k$ is the **spring constant**. It is the force the spring exerts for each metre of extension, in $\text{N m}^{-1}$. A stiffer spring needs more force for the same extension, so it has a larger $k$. The minus sign tells you which way the force acts. The force always acts to undo the extension that produced it. A stretched spring pulls back toward its natural length. A compressed spring pushes back toward its natural length.

```figure
caption: The force in a stretched spring
steps:
  - math: F = kx
    note: The size of the spring's force. The minus sign in $F = -kx$ shows only which way it points, against the extension. It does not affect the size.
  - math: F = 250 \times 0.040
    note: A garden gate's closing spring has a spring constant of $250\ \text{N m}^{-1}$ and is stretched $0.040\ \text{m}$ as the gate swings open.
  - math: F = 10\ \text{N}
    note: Directed to pull the gate shut again.
```

In a calculation, $F = kx$ gives the size of the force. The minus sign gives the direction. State the direction in words, and keep the sign out of the arithmetic.

```practice
caption: the force–extension relationship
questions:
  - ask: A screen door's closing spring has a spring constant of $60\ \text{N m}^{-1}$ and is stretched $0.15\ \text{m}$ when the door is opened. Calculate the size of the force in the spring.
    grade: achieved
    working:
      - math: F = kx
      - math: F = 60 \times 0.15
      - math: F = 9.0\ \text{N}
  - ask: A force of $7.5\ \text{N}$ compresses a toy car's suspension spring, of spring constant $150\ \text{N m}^{-1}$. Calculate the compression.
    grade: achieved
    working:
      - math: F = kx
        note: The same relationship, rearranged for the extension.
      - math: 7.5 = 150 \times x
      - math: x = 0.050\ \text{m}
  - ask: A trampoline's springs stretch as a person lands on the mat. State the direction of the springs' force at the instant of landing, and explain why.
    grade: merit
    working:
      - math: F = -kx
        note: The minus sign shows that the spring's force always acts to undo the extension that produced it.
      - note: The springs are stretched downward as the person lands.
      - note: The springs' force therefore acts upward, back toward their natural length, cushioning the landing.
```

---

## Reading the graph

A graph of force against extension shows the spring constant. The force is directly proportional to the extension, so the graph is a straight line through the origin. The gradient of the line is the force divided by the extension, which is the spring constant $k$. A steeper line means a stiffer spring.

```figure
caption: Reading the spring constant from the graph
steps:
  - graph:
      domain: [0, 0.3]
      curves:
        - poly: [40, 0]
      points:
        - at: [0.3, 12]
          color: a
          guides: true
        - at: [0.12, 2]
          label: Ep
      xlabel: extension (m)
      ylabel: force (N)
      xticks: [0.3]
      yticks: [12]
    note: The gradient of the line is the spring constant, $k = \dfrac{12}{0.3} = 40\ \text{N m}^{-1}$. The area of the triangle under the line, up to that extension, is the elastic potential energy $E_p$ stored in the spring.
```

```figure
caption: The area under the line
steps:
  - math: E_p = \tfrac{1}{2} \times \text{base} \times \text{height}
    note: The base of the triangle is the extension $x$. Its height is the force at that extension.
  - math: E_p = \tfrac{1}{2}x \times kx
    note: The height of the triangle is the force at full extension, $F = kx$.
  - math: E_p = \tfrac{1}{2}kx^2
    note: The elastic potential energy stored in the spring at extension $x$.
```

The **elastic potential energy** $E_p$ is the energy stored in a stretched or compressed spring. Work is done to stretch or compress a spring. That work is stored in the spring as elastic potential energy, and the spring gives it back when it returns to its natural length. The energy depends only on the spring constant and the extension, not on what the spring does next. The area under the graph and the formula $E_p = \tfrac{1}{2}kx^2$ give the same number.

```practice
caption: reading the graph
questions:
  - ask: The graph shows the force–extension line for a spring. Calculate the spring constant.
    graph:
      domain: [0, 0.2]
      curves:
        - poly: [80, 0]
      points:
        - at: [0.2, 16]
          color: a
          guides: true
      xlabel: extension (m)
      ylabel: force (N)
      xticks: [0.2]
      yticks: [16]
    grade: achieved
    working:
      - math: F = kx \quad\Rightarrow\quad k = \dfrac{F}{x}
      - math: k = \dfrac{16}{0.2}
      - math: k = 80\ \text{N m}^{-1}
  - ask: The graph shows the force–extension line for a spring. Calculate the elastic potential energy stored at the marked extension.
    graph:
      domain: [0, 0.5]
      curves:
        - poly: [60, 0]
      points:
        - at: [0.5, 30]
          color: a
          guides: true
      xlabel: extension (m)
      ylabel: force (N)
      xticks: [0.5]
      yticks: [30]
    grade: achieved
    working:
      - math: E_p = \tfrac{1}{2} \times \text{base} \times \text{height} = \tfrac{1}{2}Fx
        note: The area of the triangle beneath the line, up to the marked extension.
      - math: E_p = \tfrac{1}{2} \times 0.5 \times 30
      - math: E_p = 7.5\ \text{J}
  - ask: A pogo stick's spring stores $2.5\ \text{J}$ of elastic potential energy when compressed, with a spring constant of $500\ \text{N m}^{-1}$. Calculate the compression.
    grade: merit
    working:
      - math: E_p = \tfrac{1}{2}kx^2
        note: Rearranged for $x$ rather than read from a graph.
      - math: 2.5 = \tfrac{1}{2} \times 500 \times x^2
      - math: x^2 = 0.010 \qquad x = 0.10\ \text{m}
```

---

## Springs in equilibrium

A spring that holds a mass at rest is an equilibrium problem. An object at rest has zero net force on it. Only two forces act on the mass: the spring's force and the weight. Two forces add to zero only when they are equal in size and opposite in direction. So the spring's force $kx$ equals the weight $mg$.

```figure
caption: A spring holding a mass at rest
steps:
  - math: F_{spring} = F_{weight}
    note: A $0.25\ \text{kg}$ snapper hangs at rest from a spring scale. At rest, the spring's force and the fish's weight are equal and opposite.
  - math: kx = mg
    note: The spring's force written as $kx$, the weight as $mg$.
  - math: 49 \times x = 0.25 \times 9.8
    note: The spring scale has a spring constant of $49\ \text{N m}^{-1}$.
  - math: x = 0.050\ \text{m}
```

Several identical springs can share a load equally, as in the legs of a stand or the coils inside a set of scales. All the springs are compressed by the same amount, because they support the same rigid object. Identical springs with the same extension exert the same force. So the total force is shared equally, and each spring supplies its share of the weight.

```figure
caption: Several springs sharing a load
steps:
  - math: F_{springs} = F_{weight}
    note: A ute's tray rests evenly on four identical coil springs. Loaded with $50\ \text{kg}$, each spring compresses $0.025\ \text{m}$.
  - math: 4kx = mg
    note: Four springs, each compressed by the same $x$, so their forces add to support the weight.
  - math: 4 \times k \times 0.025 = 50 \times 9.8
  - math: k = 4900\ \text{N m}^{-1}
    note: The spring constant of one spring.
```

A shared load adds one step to the same balance of forces. Write the total spring force as the number of springs multiplied by $kx$, or divide the weight among the springs first.

```practice
caption: springs in equilibrium
questions:
  - ask: A market stallholder weighs a $0.40\ \text{kg}$ bag of feijoas on a spring scale, stretching the spring $0.028\ \text{m}$. Calculate the spring constant.
    grade: achieved
    working:
      - math: kx = mg
      - math: k \times 0.028 = 0.40 \times 9.8
      - math: k = 140\ \text{N m}^{-1}
  - ask: A luggage scale contains two identical springs, side by side. Weighing a $2.0\ \text{kg}$ bag compresses each spring $0.020\ \text{m}$. Calculate the spring constant of one spring.
    grade: merit
    from: "2024"
    working:
      - math: 2kx = mg
        note: Two springs, each compressed by the same $x$, sharing the weight equally.
      - math: 2 \times k \times 0.020 = 2.0 \times 9.8
      - math: k = 490\ \text{N m}^{-1}
        note: The division between the two springs is the only difference from a single-spring calculation.
  - ask: A spring of spring constant $98\ \text{N m}^{-1}$ supports a $1.0\ \text{kg}$ mass at rest, hanging vertically. Calculate the elastic potential energy stored in the spring.
    grade: excellence
    working:
      - math: kx = mg
        note: Find the extension first. The stored energy needs it.
      - math: 98 \times x = 1.0 \times 9.8
      - math: x = 0.10\ \text{m}
      - math: E_p = \tfrac{1}{2}kx^2 = \tfrac{1}{2} \times 98 \times 0.10^2
      - math: E_p = 0.49\ \text{J}
```

---

## Practice

```practice
questions:
  - ask: A dog lead's spring-loaded shock absorber has a spring constant of $400\ \text{N m}^{-1}$. Calculate the force in the spring when it is stretched $0.030\ \text{m}$.
    grade: achieved
    working:
      - math: F = kx
      - math: F = 400 \times 0.030
      - math: F = 12\ \text{N}
  - ask: State what the spring constant of a spring measures, and give its unit.
    grade: achieved
    working:
      - note: The spring constant is the force needed for each metre of extension. A stiffer spring has a larger spring constant.
      - note: Its unit is newtons per metre, $\text{N m}^{-1}$.
  - ask: State what the area under a force–extension graph represents, up to a chosen extension.
    grade: achieved
    working:
      - note: The elastic potential energy stored in the spring at that extension, $E_p = \tfrac{1}{2}kx^2$.
  - ask: A pinball machine's launch spring has a spring constant of $800\ \text{N m}^{-1}$. Calculate the force needed to compress it $0.050\ \text{m}$.
    grade: achieved
    working:
      - math: F = kx
      - math: F = 800 \times 0.050
      - math: F = 40\ \text{N}
  - ask: The graph shows the force–extension line for a spring. Calculate the spring constant.
    graph:
      domain: [0, 0.10]
      curves:
        - poly: [150, 0]
      points:
        - at: [0.10, 15]
          color: a
          guides: true
      xlabel: extension (m)
      ylabel: force (N)
      xticks: [0.10]
      yticks: [15]
    grade: achieved
    working:
      - math: F = kx \quad\Rightarrow\quad k = \dfrac{F}{x}
      - math: k = \dfrac{15}{0.10}
      - math: k = 150\ \text{N m}^{-1}
  - ask: A car door's rubber seal behaves like a spring of spring constant $500\ \text{N m}^{-1}$. Calculate the elastic potential energy stored when it is compressed $0.040\ \text{m}$.
    grade: merit
    working:
      - math: E_p = \tfrac{1}{2}kx^2
      - math: E_p = \tfrac{1}{2} \times 500 \times 0.040^2
      - math: E_p = 0.40\ \text{J}
  - ask: A stapler's spring stores $0.90\ \text{J}$ of elastic potential energy when compressed, with a spring constant of $500\ \text{N m}^{-1}$. Calculate the compression.
    grade: merit
    working:
      - math: E_p = \tfrac{1}{2}kx^2
      - math: 0.90 = \tfrac{1}{2} \times 500 \times x^2
      - math: x^2 = 0.0036 \qquad x = 0.060\ \text{m}
  - ask: A garage door's spring stretches as the door is lowered. Explain, using $F = -kx$, why the stretched spring makes the door easier to lift back up.
    grade: merit
    working:
      - math: F = -kx
        note: The minus sign shows that the spring's force opposes the extension that produced it.
      - note: The spring is stretched as the door is lowered.
      - note: The spring's force therefore acts to shorten itself, pulling upward on the door and adding to the lifting force.
  - ask: A kitchen balance holds a bag of flour at rest on three identical springs. Name the two forces acting on the flour and state how their sizes compare. Then explain why the spring constant of one spring is one third of the value calculated for the whole balance.
    grade: merit
    from: "2024"
    working:
      - note: The flour's weight acts downward, and the springs' force acts upward on the flour.
      - note: The flour is at rest, so the net force on it is zero and the two forces are equal in size.
      - math: 3kx = mg
        note: The three springs share the weight equally, and each is compressed by the same $x$, so the whole balance behaves as one spring of constant $3k$.
      - note: The constant calculated for the whole balance is $3k$. One spring supplies a third of the force at the same compression, so its constant is a third of that value.
  - ask: A market trolley's crate rests evenly on four identical springs. The total load on the springs is $200\ \text{N}$, and each compresses $0.020\ \text{m}$. Calculate the elastic potential energy stored in one spring.
    grade: excellence
    working:
      - math: F_{one} = \dfrac{200}{4} = 50\ \text{N}
        note: Share the total force among the four springs before you find one spring's stiffness.
      - math: k = \dfrac{F_{one}}{x} = \dfrac{50}{0.020} = 2500\ \text{N m}^{-1}
      - math: E_p = \tfrac{1}{2}kx^2 = \tfrac{1}{2} \times 2500 \times 0.020^2
      - math: E_p = 0.50\ \text{J}
  - ask: Three identical springs support a shelf evenly, in equilibrium. The combined system's force–extension graph is a straight line through the origin, reaching $0.030\ \text{m}$ extension at a force of $180\ \text{N}$. Calculate the elastic potential energy stored in one spring at that extension.
    grade: excellence
    working:
      - math: k_{system} = \dfrac{F}{x} = \dfrac{180}{0.030} = 6000\ \text{N m}^{-1}
        note: The gradient of the combined system's graph, read as for a single spring.
      - math: k_{one} = \dfrac{6000}{3} = 2000\ \text{N m}^{-1}
        note: Shared equally among the three springs.
      - math: E_p = \tfrac{1}{2}kx^2 = \tfrac{1}{2} \times 2000 \times 0.030^2
      - math: E_p = 0.90\ \text{J}
```

---

## Summary

A spring's force is proportional to its extension, $F = -kx$. Here $k$ is the spring constant, and the minus sign shows only that the force opposes the extension that produced it. A stretched spring pulls back. A compressed spring pushes back. On a graph of force against extension, $k$ is the gradient of the straight line through the origin. The area under the line, up to a chosen extension, is the elastic potential energy stored there: $E_p = \tfrac{1}{2}kx^2$.

A spring that holds a mass at rest is an equilibrium problem. The spring's force and the weight are equal and opposite. When several identical springs share a load equally, each spring supplies an equal fraction of the total force.

The spring constant and the stored energy are both properties of the spring. This lesson finds them without asking where the energy goes next. The next lesson, on work, energy and power, puts $E_p$ together with kinetic and gravitational potential energy. It follows the energy as a spring launches, catches or brakes a moving object.
