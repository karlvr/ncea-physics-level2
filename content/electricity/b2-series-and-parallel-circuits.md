# B2—Series, parallel and combined circuits

---

B1 gave the relationship between voltage, current and resistance for one component, $V = IR$, and the conventions of a circuit diagram. No circuit the standard examines has only one resistor. Resistors are wired one after another, or side by side, or both at once. The standard names the last case: a parallel section in series with a resistor and the source. This lesson gives the arithmetic each arrangement needs, and ends with a method for the combined shape.

---

## Series circuits

Resistors in **series** are one after another in a single loop, so there is one path for charge to follow. Every charge that leaves the source passes through every resistor in turn, and none of it can leave the loop. So the current, the rate at which charge passes a point, is the same at every point in the loop. A resistor does not use up current. It converts the energy the charge carries, not the charge itself, and the same number of charges per second flows on. An answer that treats current as smaller after a resistor earns nothing. The 2024 report names this as a Not Achieved response, candidates who *"stated that current was used up in series."*

Voltage is energy per charge, $V = \dfrac{\Delta E}{q}$. Each charge gives up some of its energy at each resistor it passes through. By the time it returns to the source it has given up all the energy the source gave it. So the voltages across the resistors add up to the source voltage. With the same current $I$ at every resistor, this gives the resource sheet's rule for combining them:

$$V = IR_1 + IR_2 + \ldots = I(R_1 + R_2 + \ldots)$$

A single resistor $R_T = R_1 + R_2 + \ldots$ would draw the same current from the same supply. Series resistors always add, so $R_T$ is larger than any one of them.

```figure
caption: Two resistors in series
steps:
  - math: R_1 = 15\ \Omega \qquad R_2 = 25\ \Omega \qquad V = 8.0\ \text{V}
    note: One loop, so the same current flows through both resistors.
  - math: R_T = R_1 + R_2 = 15 + 25 = 40\ \Omega
  - math: I = \dfrac{V}{R_T} = \dfrac{8.0}{40} = 0.20\ \text{A}
    note: The current at every point in the loop, including through each resistor separately.
  - math: V_1 = IR_1 = 0.20 \times 15 = 3.0\ \text{V} \qquad V_2 = IR_2 = 0.20 \times 25 = 5.0\ \text{V}
    note: The two voltages add back to the 8.0 V supply.
```

Any question about one resistor's share of the supply voltage follows this pattern. Find the current from the total resistance, then use $V = IR$ again on that one resistor. Reuse the current, do not recalculate it.

```practice
caption: series resistors
questions:
  - ask: Two resistors, $10\ \Omega$ and $20\ \Omega$, are wired in series across a $6.0\ \text{V}$ supply. Calculate the total resistance and the current in the circuit.
    grade: achieved
    working:
      - math: R_T = R_1 + R_2 = 10 + 20 = 30\ \Omega
      - math: I = \dfrac{V}{R_T} = \dfrac{6.0}{30} = 0.20\ \text{A}
  - ask: Two resistors, $6.0\ \Omega$ and $14\ \Omega$, are wired in series across a $10\ \text{V}$ supply. Calculate the total resistance and the current in the circuit.
    grade: achieved
    working:
      - math: R_T = R_1 + R_2 = 6.0 + 14 = 20\ \Omega
      - math: I = \dfrac{V}{R_T} = \dfrac{10}{20} = 0.50\ \text{A}
  - ask: Three resistors are wired in series across a $15\ \text{V}$ supply, carrying a current of $0.50\ \text{A}$. Two of the resistors are $8.0\ \Omega$ and $12\ \Omega$. Find the resistance of the third.
    grade: merit
    working:
      - math: R_T = \dfrac{V}{I} = \dfrac{15}{0.50} = 30\ \Omega
        note: The total resistance comes from the current that flows, before any of the three resistors is named.
      - math: R_3 = R_T - R_1 - R_2 = 30 - 8.0 - 12 = 10\ \Omega
```

The whole loop fixes the current before it reaches any single resistor. Every resistor added in series raises $R_T$ and lowers that current.

---

## Parallel circuits

Resistors in **parallel** are wired side by side, each connected straight across the same two points. So each one has the full supply voltage across it, not a share of it. At the junction where the branches meet, current has a choice of paths, and none of it is destroyed there. The current leaving the source splits among the branches, and the branch currents add back to the current the source delivers. Saying the current "splits" is not, on its own, a physics statement. The 2025 report names that phrase as a Not Achieved response, candidates who *"made generic statements like 'current splits in parallel circuits'."* Say how much splits where. At the same voltage, $I = \dfrac{V}{R}$ gives more current to the branch with less resistance.

Each branch obeys $I = \dfrac{V}{R}$ on its own, and the branch currents add to the total:

$$I_T = \dfrac{V}{R_1} + \dfrac{V}{R_2} + \ldots = V\left(\dfrac{1}{R_1} + \dfrac{1}{R_2} + \ldots\right)$$

A single resistor equivalent to the whole parallel section satisfies $\dfrac{1}{R_T} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \ldots$, the resource sheet's other rule. Adding a branch opens another route for current without closing any existing one, so more current flows at the same voltage. $R_T$, found from that larger current, is smaller than any one of the individual resistances.

```figure
caption: Two resistors in parallel
steps:
  - math: R_1 = 6.0\ \Omega \qquad R_2 = 3.0\ \Omega \qquad V = 12\ \text{V}
    note: Both resistors connect straight across the source, so both carry the full 12 V.
  - math: \dfrac{1}{R_T} = \dfrac{1}{6.0} + \dfrac{1}{3.0} = \dfrac{1}{2.0}
  - math: R_T = 2.0\ \Omega
    note: Smaller than either branch alone. A second path can only make it easier for current to flow.
  - math: I_1 = \dfrac{V}{R_1} = \dfrac{12}{6.0} = 2.0\ \text{A} \qquad I_2 = \dfrac{V}{R_2} = \dfrac{12}{3.0} = 4.0\ \text{A}
    note: Each branch draws its own current from the same voltage. The smaller resistance draws the larger current.
  - math: I_T = I_1 + I_2 = 6.0\ \text{A}
    note: Matches $I_T = \dfrac{V}{R_T} = \dfrac{12}{2.0} = 6.0\ \text{A}$, found the other way.
```

```practice
caption: parallel resistors
questions:
  - ask: Find the total resistance of a $4.0\ \Omega$ resistor and a $12\ \Omega$ resistor wired in parallel.
    grade: achieved
    working:
      - math: \dfrac{1}{R_T} = \dfrac{1}{R_1} + \dfrac{1}{R_2}
      - math: \dfrac{1}{R_T} = \dfrac{1}{4.0} + \dfrac{1}{12} = \dfrac{3}{12} + \dfrac{1}{12} = \dfrac{4}{12}
      - math: R_T = 3.0\ \Omega
  - ask: Two resistors, $5.0\ \Omega$ and $20\ \Omega$, are wired in parallel across a $20\ \text{V}$ supply. Calculate the current in each resistor.
    grade: achieved
    working:
      - math: I_1 = \dfrac{V}{R_1} = \dfrac{20}{5.0} = 4.0\ \text{A}
      - math: I_2 = \dfrac{V}{R_2} = \dfrac{20}{20} = 1.0\ \text{A}
  - ask: A $12\ \Omega$ resistor is wired in parallel with a second resistor, and the combination has a total resistance of $3.0\ \Omega$. Find the resistance of the second resistor.
    grade: merit
    working:
      - math: \dfrac{1}{R_T} = \dfrac{1}{R_1} + \dfrac{1}{R_2}
      - math: \dfrac{1}{R_2} = \dfrac{1}{3.0} - \dfrac{1}{12} = \dfrac{4}{12} - \dfrac{1}{12} = \dfrac{3}{12}
        note: Rearrange first, then substitute, so the two fractions are not combined too soon.
      - math: R_2 = 4.0\ \Omega
```

Parallel resistors always combine to less than the smallest of them, the opposite of series. A circuit that mixes the two arrangements needs both rules, applied in the right order.

---

## The combined circuit

The circuit the standard names is a parallel section wired in series with a resistor and the source. Neither rule alone solves it, because the parallel resistors do not have the whole supply voltage across them. Some of it is spent across the series resistor first. The exam draws it as a loop from the source through one or more resistors to a junction. There it splits into two branches, which rejoin at a second junction before returning to the source. Anything drawn between the source and the nearer junction, or between the far junction and the source, is in series with the whole parallel section, not with either branch alone. The method is three stages, always in this order.

**Collapse** the parallel section to the single resistance it behaves as, with $\dfrac{1}{R_T} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \ldots$. For every purpose except the branch currents, the circuit is now a simple series loop: the collapsed resistance in series with whatever else was in series with it.

**Solve** that series loop as in the first section. Add the series resistances to get $R_T$, then find the current the source delivers, $I_T = \dfrac{V}{R_T}$.

**Return** to the branches. The series resistor's own voltage, $V = I_T R$, comes off the supply first. What remains is the voltage across the parallel section. It is not the full supply voltage. That is the mistake the collapse step prevents. Apply that remaining voltage to each branch's own resistance with $I = \dfrac{V}{R}$ to get each branch current.

```figure
caption: A resistor in series with a parallel pair
steps:
  - math: R_1 = 2.0\ \Omega \;\text{(in series)} \qquad R_2 = 6.0\ \Omega, \; R_3 = 3.0\ \Omega \;\text{(in parallel)} \qquad V = 12\ \text{V}
    note: The parallel pair, $R_2$ and $R_3$, sits between the series resistor $R_1$ and the return to the source.
  - math: \dfrac{1}{R_{23}} = \dfrac{1}{6.0} + \dfrac{1}{3.0} = \dfrac{1}{2.0} \qquad R_{23} = 2.0\ \Omega
    note: Collapse the parallel section to the one resistance it behaves as.
  - math: R_T = R_1 + R_{23} = 2.0 + 2.0 = 4.0\ \Omega
    note: A simple series loop remains, the series resistor and the collapsed section.
  - math: I_T = \dfrac{V}{R_T} = \dfrac{12}{4.0} = 3.0\ \text{A}
    note: The current the source delivers, and the current through $R_1$. Nothing has branched yet.
  - math: V_1 = I_T R_1 = 3.0 \times 2.0 = 6.0\ \text{V}
    note: "Return to the branches. First, the voltage the series resistor takes from the supply."
  - math: V_{23} = V - V_1 = 12 - 6.0 = 6.0\ \text{V}
    note: What remains is across the parallel section. The two branches have this voltage, not the full 12 V.
  - math: I_2 = \dfrac{V_{23}}{R_2} = \dfrac{6.0}{6.0} = 1.0\ \text{A} \qquad I_3 = \dfrac{V_{23}}{R_3} = \dfrac{6.0}{3.0} = 2.0\ \text{A}
    note: Each branch's own current, from the voltage across it. The two add to $3.0\ \text{A}$, the current the source delivers.
```

Apply the three stages in order. Collapse whatever is drawn side by side. Solve the series loop that remains. Then return to the branches only as far as the question asks. Some questions stop at the total current. Others want a single branch's own current or voltage, which the third stage gives.

```practice
caption: the combined circuit
questions:
  - ask: A circuit has a $6.0\ \Omega$ resistor in series with a parallel pair of $4.0\ \Omega$ and $12\ \Omega$ resistors, across an $18\ \text{V}$ supply. Calculate the total resistance of the circuit and the current the supply delivers.
    grade: merit
    working:
      - math: \dfrac{1}{R_{23}} = \dfrac{1}{4.0} + \dfrac{1}{12} = \dfrac{3}{12} + \dfrac{1}{12} = \dfrac{4}{12} \qquad R_{23} = 3.0\ \Omega
        note: Collapse before you add the series resistor. The two cannot be added directly.
      - math: R_T = R_1 + R_{23} = 6.0 + 3.0 = 9.0\ \Omega
      - math: I_T = \dfrac{V}{R_T} = \dfrac{18}{9.0} = 2.0\ \text{A}
  - ask: A circuit has a $4.0\ \Omega$ resistor in series with a parallel pair of $3.0\ \Omega$ and $6.0\ \Omega$ resistors, across an $18\ \text{V}$ supply. Calculate the total current the supply delivers, and the voltage across the parallel section.
    grade: merit
    working:
      - math: \dfrac{1}{R_{23}} = \dfrac{1}{3.0} + \dfrac{1}{6.0} = \dfrac{1}{2.0} \qquad R_{23} = 2.0\ \Omega
        note: Collapse first.
      - math: R_T = R_1 + R_{23} = 4.0 + 2.0 = 6.0\ \Omega
      - math: I_T = \dfrac{V}{R_T} = \dfrac{18}{6.0} = 3.0\ \text{A}
      - math: V_1 = I_T R_1 = 3.0 \times 4.0 = 12\ \text{V}
      - math: V_{23} = 18 - 12 = 6.0\ \text{V}
  - ask: A circuit has a $3.0\ \Omega$ resistor in series with a parallel pair of $9.0\ \Omega$ and $18\ \Omega$ resistors, across a $27\ \text{V}$ supply. Calculate the current in each of the parallel resistors.
    grade: excellence
    working:
      - math: \dfrac{1}{R_{23}} = \dfrac{1}{9.0} + \dfrac{1}{18} = \dfrac{2}{18} + \dfrac{1}{18} = \dfrac{3}{18} \qquad R_{23} = 6.0\ \Omega
      - math: R_T = R_1 + R_{23} = 3.0 + 6.0 = 9.0\ \Omega
      - math: I_T = \dfrac{V}{R_T} = \dfrac{27}{9.0} = 3.0\ \text{A}
      - math: V_1 = I_T R_1 = 3.0 \times 3.0 = 9.0\ \text{V} \qquad V_{23} = 27 - 9.0 = 18\ \text{V}
        note: The question asks for the branch currents, so both intermediate voltages are needed.
      - math: I_2 = \dfrac{V_{23}}{R_2} = \dfrac{18}{9.0} = 2.0\ \text{A} \qquad I_3 = \dfrac{V_{23}}{R_3} = \dfrac{18}{18} = 1.0\ \text{A}
```

---

## Practice

```practice
questions:
  - ask: Three resistors, $5.0\ \Omega$, $15\ \Omega$ and $20\ \Omega$, are wired in series, carrying a current of $0.40\ \text{A}$. Calculate the voltage across the $15\ \Omega$ resistor.
    grade: achieved
    working:
      - math: V = IR = 0.40 \times 15 = 6.0\ \text{V}
  - ask: Two resistors, $12\ \Omega$ and $18\ \Omega$, are wired in series across a $9.0\ \text{V}$ supply. Calculate the total resistance and the current in the circuit.
    grade: achieved
    working:
      - math: R_T = R_1 + R_2 = 12 + 18 = 30\ \Omega
      - math: I = \dfrac{V}{R_T} = \dfrac{9.0}{30} = 0.30\ \text{A}
  - ask: Two resistors, $6.0\ \Omega$ and $18\ \Omega$, are wired in parallel across an $18\ \text{V}$ supply. Calculate the current in each resistor.
    grade: achieved
    working:
      - math: I_1 = \dfrac{V}{R_1} = \dfrac{18}{6.0} = 3.0\ \text{A}
      - math: I_2 = \dfrac{V}{R_2} = \dfrac{18}{18} = 1.0\ \text{A}
  - ask: Two resistors are wired in parallel. One is $6.0\ \Omega$, and the combination has a total resistance of $4.0\ \Omega$. Find the resistance of the other resistor.
    grade: merit
    working:
      - math: \dfrac{1}{R_T} = \dfrac{1}{R_1} + \dfrac{1}{R_2}
      - math: \dfrac{1}{R_2} = \dfrac{1}{4.0} - \dfrac{1}{6.0} = \dfrac{3}{12} - \dfrac{2}{12} = \dfrac{1}{12}
      - math: R_2 = 12\ \Omega
  - ask: Two resistors are wired in series across a supply. Explain why the voltages across the two resistors add up to the supply voltage.
    grade: merit
    working:
      - math: V = \dfrac{\Delta E}{q}
        note: Voltage is energy per charge.
      - note: Each charge gains a fixed energy passing through the source, and gives up part of it at each resistor in turn.
      - note: By the time a charge returns to the source it has given up all the energy the source gave it, so the energy given up at the two resistors adds to the energy gained at the source. The voltages add to the supply voltage.
  - ask: A second resistor is wired in parallel with a first one, across the same supply. Explain why the total resistance of the pair is less than the resistance of the first resistor alone.
    grade: merit
    working:
      - note: Both resistors connect across the same two points, so the first still has the full supply voltage across it and still carries the same current as before.
      - note: The second resistor opens another path for current at the same voltage, so the total current drawn from the supply increases.
      - math: R_T = \dfrac{V}{I_T}
        note: The same voltage now drives a larger total current, so the total resistance is smaller than the first resistor alone.
  - ask: Two branches are wired in parallel. One branch has a single lamp, the other has two identical lamps in series. The single lamp carries $1.4\ \text{A}$. Explain why the current in the other branch is $0.70\ \text{A}$.
    grade: merit
    from: "2024"
    working:
      - note: Both branches connect across the same two points, so both have the same voltage across them.
      - note: Two identical lamps in series have twice the resistance of one lamp, so that branch has double the resistance of the single-lamp branch.
      - math: I = \dfrac{V}{R}
        note: At the same voltage, double the resistance gives half the current. The branch carries half of $1.4\ \text{A}$.
  - ask: A circuit has a $5.0\ \Omega$ resistor in series with a parallel pair of $4.0\ \Omega$ and $12\ \Omega$ resistors, across a $24\ \text{V}$ supply. Calculate the total current the supply delivers, and the voltage across the parallel section.
    grade: merit
    working:
      - math: \dfrac{1}{R_{23}} = \dfrac{1}{4.0} + \dfrac{1}{12} = \dfrac{3}{12} + \dfrac{1}{12} = \dfrac{4}{12} \qquad R_{23} = 3.0\ \Omega
      - math: R_T = R_1 + R_{23} = 5.0 + 3.0 = 8.0\ \Omega
      - math: I_T = \dfrac{V}{R_T} = \dfrac{24}{8.0} = 3.0\ \text{A}
      - math: V_1 = I_T R_1 = 3.0 \times 5.0 = 15\ \text{V} \qquad V_{23} = 24 - 15 = 9.0\ \text{V}
  - ask: A ute's rear-window demister has two heating elements, of resistance $12\ \Omega$ and $4.0\ \Omega$, wired in parallel with each other and in series with a $5.0\ \Omega$ control resistor, across a $16\ \text{V}$ supply. Show that the total resistance of the parallel section is $3.0\ \Omega$, then calculate the current the supply delivers.
    grade: merit
    from: "2023"
    working:
      - math: \dfrac{1}{R_P} = \dfrac{1}{12} + \dfrac{1}{4.0} = \dfrac{1}{12} + \dfrac{3}{12} = \dfrac{4}{12}
        note: A "show that" answer must show the two fractions added, not only the resistance that results.
      - math: R_P = 3.0\ \Omega
      - math: R_T = R_P + R_{\text{control}} = 5.0 + 3.0 = 8.0\ \Omega
      - math: I = \dfrac{V}{R_T} = \dfrac{16}{8.0} = 2.0\ \text{A}
  - ask: A harvester's warning circuit has three identical lamps. Lamp D is on its own branch, and lamps B and C are in series on the other branch. The two branches are in parallel, and in series with a $4.0\ \Omega$ rheostat, across a $20\ \text{V}$ supply. The current in lamp D is $2.0\ \text{A}$. Explain why the current in the branch with lamps B and C is $1.0\ \text{A}$, then show that the resistance of a single lamp is $4.0\ \Omega$.
    grade: excellence
    from: "2024"
    working:
      - math: I_{BC} = \dfrac{I_D}{2} = 1.0\ \text{A}
        note: Both branches connect across the same two points, so both have the same voltage. Two identical lamps in series double the resistance of that branch. At a fixed voltage, double the resistance halves the current.
      - math: I_T = I_D + I_{BC} = 2.0 + 1.0 = 3.0\ \text{A}
        note: The branches recombine at the rheostat, so the source delivers their sum.
      - math: V_{\text{rheostat}} = I_T R = 3.0 \times 4.0 = 12\ \text{V}
      - math: V_{\text{parallel}} = 20 - 12 = 8.0\ \text{V}
        note: What is left of the supply voltage is across the parallel section, not the full 20 V.
      - math: R_{\text{lamp}} = \dfrac{V_{\text{parallel}}}{I_D} = \dfrac{8.0}{2.0} = 4.0\ \Omega
        note: Lamp D's branch has no other resistor in it, so its resistance follows from the voltage across it and its own current.
  - ask: A circuit has a $2.0\ \Omega$ resistor in series with a parallel pair, across a $15\ \text{V}$ supply. One of the parallel resistors is $9.0\ \Omega$ and carries a current of $1.0\ \text{A}$. Find the resistance of the other parallel resistor.
    grade: excellence
    working:
      - math: V_{\text{parallel}} = I R = 1.0 \times 9.0 = 9.0\ \text{V}
        note: The known branch gives the voltage across the whole parallel section. The total current and the unknown resistance both need it.
      - math: V_{\text{series}} = 15 - 9.0 = 6.0\ \text{V}
      - math: I_T = \dfrac{V_{\text{series}}}{R_{\text{series}}} = \dfrac{6.0}{2.0} = 3.0\ \text{A}
      - math: I_{\text{other}} = I_T - 1.0 = 2.0\ \text{A}
        note: The two branch currents add to the total, so the second is the total minus the first.
      - math: R_{\text{other}} = \dfrac{V_{\text{parallel}}}{I_{\text{other}}} = \dfrac{9.0}{2.0} = 4.5\ \Omega
```

---

## Summary

Series resistors add: $R_T = R_1 + R_2 + \ldots$, because the same current crosses each one in turn and their voltages add to the supply. Parallel resistors combine by $\dfrac{1}{R_T} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \ldots$, because each branch has the full voltage and the branch currents add to the total. The result is always smaller than the smallest branch, because an extra path can only draw more current.

The combined circuit, a parallel section in series with a resistor and the source, needs both rules in order. Collapse the parallel section to one resistance. Solve the series loop that remains for the total current. Then subtract the series resistor's own voltage to find the voltage across the parallel section, and from that each branch's own current.

B3 turns the currents and voltages this lesson finds into power and energy, and asks what changes in a circuit like this one when a component fails.
