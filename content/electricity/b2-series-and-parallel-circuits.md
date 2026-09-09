# B2—Series, parallel and combined circuits

---

B1 gave the relationship between voltage, current and resistance for one component, $V = IR$, and the conventions a circuit diagram is drawn in. No circuit the standard examines has only one resistor. Resistors are wired one after another, or side by side, or — in the arrangement the standard singles out, a parallel section in series with a resistor and the source — both at once. This lesson is the arithmetic each arrangement needs, ending in a method for the combined shape that applies to every circuit built like it.

---

## Series circuits

Resistors in **series** sit one after another in a single loop, so there is only one path for charge to follow. Every charge that leaves the source passes through every resistor in turn, and none of it can leave the loop anywhere else — so the rate at which charge passes any point in the loop, the current, is the same at every point. Current is not a fluid that a resistor uses up; a resistor converts the energy the charge carries, not the charge itself, and the charge flows on unchanged in number per second. An answer that treats current as smaller after a resistor earns nothing: the 2024 report names exactly this as a Not Achieved response, candidates who *"stated that current was used up in series."*

Voltage is energy per charge, $V = \dfrac{\Delta E}{q}$. Each charge gives up some of its energy at each resistor it passes through, and by the time it returns to the source it has given up all the energy the source gave it — so the voltages across the resistors add up to the source voltage. Combining that with the same current $I$ at every resistor gives the resource sheet's rule for combining them:

$$V = IR_1 + IR_2 + \ldots = I(R_1 + R_2 + \ldots)$$

so a single resistor $R_T = R_1 + R_2 + \ldots$ would draw the same current from the same supply. Series resistors always add, so $R_T$ is larger than any one of them.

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

Finding the current from the total resistance, then using $V = IR$ a second time on one resistor alone, is the pattern for any question about a single resistor's share of the supply voltage — the current found first is reused, not recalculated.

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
        note: The total resistance comes from the current actually flowing, before any of the three resistors is named.
      - math: R_3 = R_T - R_1 - R_2 = 30 - 8.0 - 12 = 10\ \Omega
```

The current is fixed by the whole loop before it reaches any single resistor, and every resistor added in series only raises $R_T$ and lowers that current further.

---

## Parallel circuits

Resistors in **parallel** are wired side by side, each connected straight across the same two points — so each one sees the full supply voltage, not a share of it. Current has a choice of paths at the junction where the branches meet, and none of it is destroyed there, so the current leaving the source splits among the branches and the branch currents add back to the current the source delivers. Saying the current "splits" is not, on its own, a physics statement — the 2025 report flags exactly that phrase as a Not Achieved response, candidates who *"made generic statements like 'current splits in parallel circuits'."* What has to be said is how much splits where: at the same voltage, $I = \dfrac{V}{R}$ gives more current to the branch with less resistance.

Each branch obeys $I = \dfrac{V}{R}$ on its own, and the branch currents add to the total:

$$I_T = \dfrac{V}{R_1} + \dfrac{V}{R_2} + \ldots = V\left(\dfrac{1}{R_1} + \dfrac{1}{R_2} + \ldots\right)$$

so a single resistor equivalent to the whole parallel section satisfies $\dfrac{1}{R_T} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \ldots$, the resource sheet's other rule. Adding a branch opens another route for current without closing any of the existing ones, so more current flows at the same voltage than before — and $R_T$, found from that larger current, comes out smaller than any one of the individual resistances.

```figure
caption: Two resistors in parallel
steps:
  - math: R_1 = 6.0\ \Omega \qquad R_2 = 3.0\ \Omega \qquad V = 12\ \text{V}
    note: Both resistors connect straight across the source, so both carry the full 12 V.
  - math: \dfrac{1}{R_T} = \dfrac{1}{6.0} + \dfrac{1}{3.0} = \dfrac{1}{2.0}
  - math: R_T = 2.0\ \Omega
    note: Smaller than either branch alone — a second path can only make it easier for current to flow.
  - math: I_1 = \dfrac{V}{R_1} = \dfrac{12}{6.0} = 2.0\ \text{A} \qquad I_2 = \dfrac{V}{R_2} = \dfrac{12}{3.0} = 4.0\ \text{A}
    note: Each branch draws its own current from the same voltage — the smaller resistance draws the larger current.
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
        note: Rearranging first, before substituting, keeps the two fractions from being combined too soon.
      - math: R_2 = 4.0\ \Omega
```

Parallel resistors always combine to less than the smallest of them, which is the opposite of series — and a circuit that mixes the two arrangements needs both rules applied in the right order, not one rule guessed at the whole thing.

---

## The combined circuit

The circuit the standard names — a parallel section wired in series with a resistor and the source — cannot be solved by either rule alone, because the parallel resistors do not see the whole supply voltage: some of it is spent crossing the series resistor first. The exam draws it as a loop from the source through one or more resistors to a junction, where it splits into two branches that rejoin at a second junction before returning to the source. Anything drawn between the source and the nearer junction, or between the far junction and the source, is in series with the whole parallel section — not with either branch alone. The method is three stages, always in this order.

**Collapse** the parallel section to the single resistance it behaves as, using $\dfrac{1}{R_T} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \ldots$. The circuit is now, for every purpose except the branch currents, a simple series loop: the collapsed resistance in series with whatever else was already in series with it.

**Solve** that series loop exactly as in the first section: $R_T$ from adding the series resistances, then the current the source delivers, $I_T = \dfrac{V}{R_T}$.

**Walk back** down to the branches. The series resistor's own voltage, $V = I_T R$, comes off the supply first; what remains is the voltage the parallel section actually sees — not the full supply voltage, which is the mistake the collapse step exists to prevent. That remaining voltage, applied to each branch's own resistance with $I = \dfrac{V}{R}$, gives each branch current.

```figure
caption: A resistor in series with a parallel pair
steps:
  - math: R_1 = 2.0\ \Omega \;\text{(in series)} \qquad R_2 = 6.0\ \Omega, \; R_3 = 3.0\ \Omega \;\text{(in parallel)} \qquad V = 12\ \text{V}
    note: The parallel pair, $R_2$ and $R_3$, sits between the series resistor $R_1$ and the return to the source.
  - math: \dfrac{1}{R_{23}} = \dfrac{1}{6.0} + \dfrac{1}{3.0} = \dfrac{1}{2.0} \qquad R_{23} = 2.0\ \Omega
    note: Collapse the parallel section to the one resistance it behaves as.
  - math: R_T = R_1 + R_{23} = 2.0 + 2.0 = 4.0\ \Omega
    note: A simple series loop remains — the series resistor and the collapsed section.
  - math: I_T = \dfrac{V}{R_T} = \dfrac{12}{4.0} = 3.0\ \text{A}
    note: The current the source delivers, and the current through $R_1$ — nothing has branched yet.
  - math: V_1 = I_T R_1 = 3.0 \times 2.0 = 6.0\ \text{V}
    note: "Walk back down: the voltage the series resistor takes from the supply."
  - math: V_{23} = V - V_1 = 12 - 6.0 = 6.0\ \text{V}
    note: What remains is shared across the parallel section — the two branches see this voltage, not the full 12 V.
  - math: I_2 = \dfrac{V_{23}}{R_2} = \dfrac{6.0}{6.0} = 1.0\ \text{A} \qquad I_3 = \dfrac{V_{23}}{R_3} = \dfrac{6.0}{3.0} = 2.0\ \text{A}
    note: Each branch's own current, from the voltage it actually sees. The two add to $3.0\ \text{A}$, the current the source delivers.
```

The three stages read off the question, in order: collapse whatever is drawn side by side, solve the series loop that leaves, then walk back down only as far as the question asks — some questions stop at the total current, others want a single branch's own current or voltage, and the third stage is where those live.

```practice
caption: the combined circuit
questions:
  - ask: A circuit has a $6.0\ \Omega$ resistor in series with a parallel pair of $4.0\ \Omega$ and $12\ \Omega$ resistors, across an $18\ \text{V}$ supply. Calculate the total resistance of the circuit and the current the supply delivers.
    grade: merit
    working:
      - math: \dfrac{1}{R_{23}} = \dfrac{1}{4.0} + \dfrac{1}{12} = \dfrac{3}{12} + \dfrac{1}{12} = \dfrac{4}{12} \qquad R_{23} = 3.0\ \Omega
        note: Collapse before adding the series resistor — the two cannot be added directly.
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
        note: The walk back goes all the way to the branches this time, so both intermediate voltages are needed.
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
        note: A "show that" answer must show the two fractions added, not just the resistance that results.
      - math: R_P = 3.0\ \Omega
      - math: R_T = R_P + R_{\text{control}} = 5.0 + 3.0 = 8.0\ \Omega
      - math: I = \dfrac{V}{R_T} = \dfrac{16}{8.0} = 2.0\ \text{A}
  - ask: A harvester's warning circuit has three identical lamps — lamp D on its own branch, and lamps B and C in series on the other branch — the two branches in parallel and in series with a $4.0\ \Omega$ rheostat, across a $20\ \text{V}$ supply. The current in lamp D is $2.0\ \text{A}$. Explain why the current in the branch with lamps B and C is $1.0\ \text{A}$, then show that the resistance of a single lamp is $4.0\ \Omega$.
    grade: excellence
    from: "2024"
    working:
      - math: I_{BC} = \dfrac{I_D}{2} = 1.0\ \text{A}
        note: Both branches connect across the same two points, so both see the same voltage. Two identical lamps in series double the resistance of that branch, and at a fixed voltage, double the resistance halves the current.
      - math: I_T = I_D + I_{BC} = 2.0 + 1.0 = 3.0\ \text{A}
        note: The branches recombine at the rheostat, so the source delivers their sum.
      - math: V_{\text{rheostat}} = I_T R = 3.0 \times 4.0 = 12\ \text{V}
      - math: V_{\text{parallel}} = 20 - 12 = 8.0\ \text{V}
        note: What is left of the supply voltage is shared across the parallel section, not the full 20 V.
      - math: R_{\text{lamp}} = \dfrac{V_{\text{parallel}}}{I_D} = \dfrac{8.0}{2.0} = 4.0\ \Omega
        note: Lamp D's branch has no other resistor in it, so its resistance follows directly from the voltage it sees and its own current.
  - ask: A circuit has a $2.0\ \Omega$ resistor in series with a parallel pair, across a $15\ \text{V}$ supply. One of the parallel resistors is $9.0\ \Omega$ and carries a current of $1.0\ \text{A}$. Find the resistance of the other parallel resistor.
    grade: excellence
    working:
      - math: V_{\text{parallel}} = I R = 1.0 \times 9.0 = 9.0\ \text{V}
        note: The known branch gives the voltage across the whole parallel section before either total current or the unknown resistance is reachable.
      - math: V_{\text{series}} = 15 - 9.0 = 6.0\ \text{V}
      - math: I_T = \dfrac{V_{\text{series}}}{R_{\text{series}}} = \dfrac{6.0}{2.0} = 3.0\ \text{A}
      - math: I_{\text{other}} = I_T - 1.0 = 2.0\ \text{A}
        note: The two branch currents add to the total, so the second is what remains once the first is subtracted.
      - math: R_{\text{other}} = \dfrac{V_{\text{parallel}}}{I_{\text{other}}} = \dfrac{9.0}{2.0} = 4.5\ \Omega
```

---

## Summary

Series resistors add: $R_T = R_1 + R_2 + \ldots$, because the same current crosses each one in turn and their voltages add to the supply. Parallel resistors combine by $\dfrac{1}{R_T} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \ldots$, because each branch sees the full voltage and the branch currents add to the total — and the result is always smaller than the smallest branch, since an extra path can only draw more current, never less.

The combined circuit — a parallel section in series with a resistor and the source, the shape the standard names outright — needs both rules in order: collapse the parallel section to one resistance, solve the series loop that remains for the total current, then walk back down through the series resistor's own voltage to find what the parallel section actually sees, and from there each branch's own current.

The values this lesson finds — current, voltage, resistance, at the supply and at every branch — are what the next lesson spends: B3 turns them into power and energy, and asks what changes in a circuit like this one when a component fails.
