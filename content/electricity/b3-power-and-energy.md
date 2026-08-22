# B3—Power and energy

---

B2 solved a combined circuit by collapsing its parallel section to one resistance, finding the total current, and walking the voltages back out to every component. B3 asks what those currents and voltages cost: the rate each component converts electrical energy, which is power — the quantity brightness names, and the one that decides who gets brighter and who gets dimmer when a lamp blows or a switch opens.

---

## Power as a rate of energy transfer

B1 defined current as charge per time and voltage as energy per charge. Multiplying the two together gives energy per time — the rate a component converts electrical energy, which is power, in watts.

```figure
caption: Power from current and voltage
steps:
  - math: I = \dfrac{q}{t} \qquad V = \dfrac{\Delta E}{q}
    note: Current and voltage, exactly as B1 defined them.
  - math: IV = \dfrac{q}{t} \times \dfrac{\Delta E}{q}
    note: Multiply the two together.
  - math: IV = \dfrac{\Delta E}{t} = P
    note: The charge cancels, leaving energy per time — power.
```

$P = \dfrac{\Delta E}{t}$ and $P = IV$ are the same rate, read two ways. Either form starts from whichever quantities a question gives.

```figure
caption: Power from a heating element's current
steps:
  - math: V = 230\ \text{V} \qquad I = 4.0\ \text{A}
    note: A jug's heating element, on the household mains supply.
  - math: P = IV
  - math: P = 230 \times 4.0
  - math: P = 920\ \text{W}
    note: Two significant figures, matching the current given.
```

```practice
caption: power as a rate
questions:
  - ask: A jet boat's spotlight draws a current of $5.0\ \text{A}$ from its $12\ \text{V}$ battery. Calculate the power it converts.
    grade: achieved
    working:
      - math: P = IV = 12 \times 5.0 = 60\ \text{W}
  - ask: A phone charger converts $1800\ \text{J}$ of electrical energy in $3.0$ minutes. Calculate its power output.
    grade: achieved
    working:
      - math: t = 3.0 \times 60 = 180\ \text{s}
        note: Convert the time to seconds before dividing.
      - math: P = \dfrac{\Delta E}{t} = \dfrac{1800}{180} = 10\ \text{W}
```

---

## Power from resistance

The resource sheet gives only $P = IV$ and $P = \dfrac{\Delta E}{t}$; a question that supplies resistance instead of both current and voltage needs one more substitution. B1's $V = IR$ turns $P = IV$ into two more forms, each useful when a different pair of quantities is known.

```figure
caption: Power from current and resistance
steps:
  - math: P = IV \qquad V = IR
    note: The resistor's own relationship, from B1.
  - math: P = I(IR)
    note: Substitute for the voltage.
  - math: P = I^2R
    note: Power from current and resistance alone — no voltage needed.
```

```figure
caption: Power from voltage and resistance
steps:
  - math: P = IV \qquad I = \dfrac{V}{R}
    note: The same relationship, rearranged for current instead.
  - math: P = \dfrac{V}{R} \times V
    note: Substitute for the current.
  - math: P = \dfrac{V^2}{R}
    note: Power from voltage and resistance alone — no current needed.
```

All four forms describe the same power. Current and resistance given call for $P = I^2R$; voltage and resistance given call for $P = \dfrac{V^2}{R}$; current and voltage together call for $P = IV$ itself. Choosing between them is choosing which substitution to skip.

```practice
caption: power from resistance
questions:
  - ask: A heating element of resistance $20\ \Omega$ carries a current of $6.0\ \text{A}$. Calculate the power it converts.
    grade: achieved
    working:
      - math: P = I^2R = 6.0^2 \times 20 = 720\ \text{W}
  - ask: A lamp of resistance $24\ \Omega$ is connected across a $12\ \text{V}$ battery. Calculate the power it converts.
    grade: achieved
    working:
      - math: P = \dfrac{V^2}{R} = \dfrac{12^2}{24} = 6.0\ \text{W}
  - ask: A $4.0\ \Omega$ resistor and a $6.0\ \Omega$ resistor are connected in series across a $20\ \text{V}$ supply. Calculate the power converted in the $6.0\ \Omega$ resistor.
    grade: merit
    working:
      - math: R_T = 4.0 + 6.0 = 10\ \Omega
        note: The series total, from B2.
      - math: I = \dfrac{V}{R_T} = \dfrac{20}{10} = 2.0\ \text{A}
        note: The one current every series component shares.
      - math: P = I^2R = 2.0^2 \times 6.0 = 24\ \text{W}
```

---

## Brightness as power

Brightness is the everyday word for a lamp's power: the faster it converts electrical energy to light, the brighter it looks. Comparing two lamps' brightness is comparing their power — a lamp carrying the larger current is not necessarily the brighter one, unless the voltage across it is known too.

A lamp's rating names the power it converts at its rated voltage, and the same relationships give the current it draws and the resistance it has at that point.

```figure
caption: A lamp's rated current and resistance
steps:
  - math: V = 6.0\ \text{V} \qquad P = 3.0\ \text{W}
    note: The lamp's rating — the power it converts at its rated voltage.
  - math: I = \dfrac{P}{V} = \dfrac{3.0}{6.0} = 0.50\ \text{A}
    note: Rearrange $P = IV$ for the current.
  - math: R = \dfrac{V}{I} = \dfrac{6.0}{0.50} = 12\ \Omega
    note: The resistance follows from $V = IR$, or directly from $R = \dfrac{V^2}{P}$.
```

```practice
caption: lamp ratings
questions:
  - ask: A torch bulb is labelled $3.0\ \text{V}\ 0.60\ \text{W}$. Calculate the current it draws at its rated voltage.
    grade: achieved
    working:
      - math: I = \dfrac{P}{V} = \dfrac{0.60}{3.0} = 0.20\ \text{A}
  - ask: A car tail-light is labelled $12\ \text{V}\ 24\ \text{W}$. Calculate its resistance.
    grade: achieved
    working:
      - math: R = \dfrac{V^2}{P} = \dfrac{12^2}{24} = 6.0\ \Omega
```

A lamp's rating is the power it converts at one particular voltage. Run it at a different voltage, and its power changes with it — which is exactly what a fault or a failed neighbour does to every remaining component in a circuit.

---

## When a lamp blows or a switch opens

An explanation question about a lamp blowing or a switch opening is answered in a fixed order: name what the supply voltage fixes, find what the change does to the total resistance, then to the current, then to each remaining component's own power. The 2024 report names a mistake the 2025 report repeats word for word: candidates "thought that if a component in a circuit changed that all other quantities remained unchanged." Working through the order above is what rules that out — each quantity is found from the one before it, never assumed. The same two reports single out the candidates who get furthest as the ones who "started by correctly stating what happened to the total resistance of a circuit when a component in a circuit was changed" — the second step in the order, taken first.

In a series circuit every component shares one current, so a change to one resistance changes the total, and the current everywhere with it.

```figure
caption: A lamp's resistance drops, in series
steps:
  - math: V\ \textsf{is fixed}
    note: Nothing in the circuit can change what the supply itself provides.
  - math: R_T\ \textsf{decreases}
    note: The faulty lamp's resistance drops, and the series total is the sum of every resistance, so the total drops too.
  - math: I = \dfrac{V}{R_T} \implies I\ \textsf{increases}
    note: The fixed voltage over a smaller total resistance drives more current everywhere around the one loop.
  - math: P = I^2R \implies P\ \textsf{increases for the other lamp}
    note: Its own resistance has not changed, so the larger current alone raises its power — it is brighter.
```

In a parallel section fed through a resistor in series with the source — B2's named shape — losing a branch changes the parallel section's own resistance, and everything downstream of that follows.

```figure
caption: A lamp fails open, in a parallel section
steps:
  - math: V\ \textsf{is fixed}
  - math: R_T\ \textsf{increases}
    note: One branch of the parallel section opens, raising that section's own resistance, and the total resistance with it.
  - math: I = \dfrac{V}{R_T} \implies I\ \textsf{decreases}
    note: Less current is drawn from the supply overall.
  - math: V_R = IR \implies V_R\ \textsf{decreases}
    note: A smaller current means a smaller drop across the series resistor.
  - math: V_P = V - V_R \implies V_P\ \textsf{increases}
    note: Whatever the resistor no longer takes is left for the parallel section.
  - math: P = \dfrac{V_P^2}{R} \implies P\ \textsf{increases for the remaining lamp}
    note: Its own resistance is unchanged, so the larger voltage alone raises its power — brighter.
```

A component wired directly across the supply, with nothing else in series to take a share of it, behaves differently again.

```figure
caption: A lamp fails open, directly across the supply
steps:
  - math: V\ \textsf{is fixed, and every branch is connected directly across it}
    note: With nothing else in series, each branch's own voltage is the supply voltage itself.
  - math: R_T\ \textsf{increases}
    note: One branch opens, removing a path, so the combined resistance of what remains is larger.
  - math: I = \dfrac{V}{R_T} \implies I\ \textsf{decreases}
    note: Less total current is drawn from the supply.
  - math: V_{other}\ \textsf{unchanged} \qquad R_{other}\ \textsf{unchanged}
    note: The surviving branch is still connected across the same fixed voltage, and its own resistance has not changed.
  - math: P = \dfrac{V_{other}^2}{R_{other}} \implies P\ \textsf{unchanged}
    note: Neither quantity in its own power changed, so its brightness does not either — only the total current drawn from the supply fell.
```

The three cases share their first two steps and part company at the third. In series, every component shares the one current, so a change anywhere changes the current everywhere. In a parallel section behind a shared series resistor, the components share a voltage that itself depends on the total current, so it moves when a branch fails. Only a branch wired directly across a supply that nothing else shares keeps its own voltage, and its own power, untouched by what happens elsewhere in the circuit.

```practice
caption: what changes and what does not
questions:
  - ask: Two identical lamps are connected in parallel with each other, directly across a $9.0\ \text{V}$ battery, with no other component in the circuit. State the voltage across each lamp, and explain why.
    grade: achieved
    working:
      - math: V_{lamp} = V = 9.0\ \text{V}
        note: Branches wired directly across a supply share its voltage, whatever else happens in another branch.
  - ask: A resistor of resistance $R$ is connected in series with a lamp, across a supply of fixed voltage. The lamp is replaced with one of smaller resistance. Use physics principles to explain what happens to the power converted in the resistor.
    grade: merit
    working:
      - math: R_T\ \textsf{decreases}
        note: The lamp's own resistance is smaller, and the series total is the sum of both.
      - math: I = \dfrac{V}{R_T} \implies I\ \textsf{increases}
        note: The supply voltage is fixed, so a smaller total resistance drives more current around the loop.
      - math: P = I^2R \implies P\ \textsf{increases in the resistor}
        note: The resistor's own resistance has not changed, so the larger current alone raises the power it converts.
  - ask: A dimmer resistor is connected in series with two identical headlamps that are connected in parallel with each other, across a ute's $12\ \text{V}$ battery. One headlamp fails and stops working. Use physics principles to explain what happens to the brightness of the other headlamp.
    grade: excellence
    from: "2024"
    working:
      - math: R_T\ \textsf{increases}
        note: One parallel branch is lost, so the parallel section's own resistance rises, and the total resistance rises with it.
      - math: I = \dfrac{V}{R_T} \implies I\ \textsf{decreases}
        note: The battery voltage is fixed, so a larger total resistance draws less current overall.
      - math: V_{dimmer} = IR \implies V_{dimmer}\ \textsf{decreases}
        note: Less current means a smaller drop across the dimmer resistor.
      - math: V_{lamp} = V - V_{dimmer} \implies V_{lamp}\ \textsf{increases}
        note: What the dimmer resistor no longer takes is left for the remaining headlamp.
      - math: P = \dfrac{V_{lamp}^2}{R} \implies P\ \textsf{increases}
        note: The headlamp's own resistance is unchanged, so the larger voltage alone raises its power — it is brighter.
```

---

## Practice

```practice
questions:
  - ask: A jet boat's bilge pump motor draws a current of $6.0\ \text{A}$ from its $12\ \text{V}$ battery. Calculate the power it converts.
    grade: achieved
    working:
      - math: P = IV = 12 \times 6.0 = 72\ \text{W}
  - ask: A string of kapa haka stage lights converts $5.4 \times 10^4\ \text{J}$ of energy in $15$ minutes. Calculate its power output.
    grade: achieved
    working:
      - math: t = 15 \times 60 = 900\ \text{s}
        note: Convert the time to seconds before dividing.
      - math: P = \dfrac{\Delta E}{t} = \dfrac{5.4 \times 10^4}{900} = 60\ \text{W}
  - ask: A $15\ \Omega$ resistor is connected in series with a lamp of resistance $10\ \Omega$, across a $25\ \text{V}$ supply. Calculate the power converted in the lamp.
    grade: merit
    working:
      - math: R_T = 15 + 10 = 25\ \Omega
      - math: I = \dfrac{V}{R_T} = \dfrac{25}{25} = 1.0\ \text{A}
      - math: P = I^2R = 1.0^2 \times 10 = 10\ \text{W}
  - ask: A $30\ \Omega$ lamp is connected in parallel with a $60\ \Omega$ resistor, across a $12\ \text{V}$ supply. Calculate the total power converted by the two together.
    grade: merit
    working:
      - math: \dfrac{1}{R_T} = \dfrac{1}{30} + \dfrac{1}{60} \implies R_T = 20\ \Omega
        note: Collapse the parallel pair to one resistance, as in B2.
      - math: P = \dfrac{V^2}{R_T} = \dfrac{12^2}{20} = 7.2\ \text{W}
        note: Both components share the full supply voltage, so their combined resistance carries it directly.
  - ask: A bach's veranda lighting has two lamps connected in parallel with each other, and this parallel pair connected in series with a single switch to the battery. Explain what happens to the lamps when the switch is opened.
    grade: merit
    working:
      - math: \textsf{switch open} \implies \textsf{circuit broken}
        note: The switch is in series with the whole lighting circuit, not with just one lamp.
      - math: I = 0\ \textsf{everywhere in the circuit}
        note: No closed path means no current, in every branch at once.
      - math: \textsf{both lamps go out}
  - ask: A $12\ \Omega$ resistor and a $6.0\ \Omega$ resistor are connected in parallel with each other. This parallel pair is connected in series with a $5.0\ \Omega$ resistor and an $18\ \text{V}$ supply. Calculate the energy converted to heat by the $5.0\ \Omega$ resistor in $3.0$ minutes.
    grade: excellence
    from: "2023"
    working:
      - math: \dfrac{1}{R_P} = \dfrac{1}{12} + \dfrac{1}{6.0} \implies R_P = 4.0\ \Omega
        note: Collapse the parallel pair to one resistance first, as B2's combined circuits do.
      - math: R_T = 4.0 + 5.0 = 9.0\ \Omega
      - math: I = \dfrac{V}{R_T} = \dfrac{18}{9.0} = 2.0\ \text{A}
        note: The total current is also the current through the $5.0\ \Omega$ resistor, since it carries the whole circuit's current in series.
      - math: P = I^2R = 2.0^2 \times 5.0 = 20\ \text{W}
      - math: E = Pt = 20 \times 180 = 3.6 \times 10^3\ \text{J}
        note: Three minutes converted to $180\ \text{s}$ before multiplying.
  - ask: A milking shed's water heater and lamp are connected directly in parallel with each other across the $230\ \text{V}$ mains, with no other component between either of them and the supply. The lamp fails and stops working. Use physics principles to explain the effect this has on the current drawn from the supply, and on the power converted by the water heater.
    grade: excellence
    from: "2025"
    working:
      - math: R_T\ \textsf{increases}
        note: Losing the lamp's branch removes a path for current, so the combined resistance of the two components rises.
      - math: I = \dfrac{V}{R_T} \implies I\ \textsf{decreases}
        note: The mains voltage is fixed, so a larger combined resistance draws less total current from the supply.
      - math: V_{heater}\ \textsf{unchanged} \qquad R_{heater}\ \textsf{unchanged}
        note: The heater is still connected directly across the same $230\ \text{V}$ supply, with nothing else in series to take a share of it.
      - math: P = \dfrac{V_{heater}^2}{R_{heater}} \implies P\ \textsf{unchanged for the heater}
        note: The current drawn from the supply falls, but the heater itself keeps converting energy at the same rate.
```

---

## Summary

Power is the rate energy is converted, $P = \dfrac{\Delta E}{t}$, and $P = IV$ is the same rate built from B1's own current and voltage. Substituting $V = IR$ gives two more forms, $P = I^2R$ and $P = \dfrac{V^2}{R}$, for whenever a question supplies resistance instead of both current and voltage. Brightness is power by another name, so comparing two lamps means comparing what each converts, not just what each carries or drops.

The reasoning questions this module has been building toward come down to one order: the supply voltage is fixed, a change to one component changes the total resistance, that changes the current, and only then does each remaining component's own power change. A full combined-circuit question is built the same way — a total resistance collapsed as in B2, a current found from it, and a power taken from whatever is left at the component in question.

Module B is complete: current, voltage and resistance defined, combined into series and parallel circuits, and costed in power. Module C turns to the magnetic force a current feels, starting with the motor effect.
