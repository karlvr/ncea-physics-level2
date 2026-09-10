# B3—Power and energy

---

B2 solved a combined circuit by collapsing its parallel section to one resistance, finding the total current, and then finding the voltage across every component. This lesson uses those currents and voltages to find the rate at which each component converts electrical energy. That rate is power. The lesson ends with what happens to the power of each lamp, and so to its brightness, when a lamp blows or a switch opens.

---

## Power as a rate of energy transfer

Power is the rate at which a component converts electrical energy into another form. A lamp converts electrical energy into light and heat. Its power is the energy it converts each second. The unit of power is the watt, $\text{W}$, which is one joule per second. Current is charge per time, $I = \dfrac{q}{t}$. Voltage is energy per charge, $V = \dfrac{\Delta E}{q}$. Multiply the two together and the charge cancels. The result is energy per time, which is power.

```figure
caption: Power from current and voltage
steps:
  - math: I = \dfrac{q}{t} \qquad V = \dfrac{\Delta E}{q}
    note: Current is charge per time. Voltage is energy per charge.
  - math: IV = \dfrac{q}{t} \times \dfrac{\Delta E}{q}
    note: Multiply the two together.
  - math: IV = \dfrac{\Delta E}{t} = P
    note: The charge cancels, and energy per time is left. That is power.
```

$P = \dfrac{\Delta E}{t}$ and $P = IV$ are the same rate, written two ways. Start from the form that uses the quantities the question gives.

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
      - math: \Delta E = 1800\ \text{J} \qquad t = 3.0\ \text{min} = 180\ \text{s}
        note: The time is given in minutes. Power is the energy converted each second.
      - math: P = \dfrac{\Delta E}{t} = \dfrac{1800}{180} = 10\ \text{W}
```

---

## Power from resistance

The resource sheet gives only $P = IV$ and $P = \dfrac{\Delta E}{t}$. A question that gives a resistance, and only one of current and voltage, needs one more substitution. Substitute $V = IR$ into $P = IV$ to get two more forms, one for each pair of known quantities.

```figure
caption: Power from current and resistance
steps:
  - math: P = IV \qquad V = IR
    note: The relationship between voltage, current and resistance for one component.
  - math: P = I(IR)
    note: Substitute for the voltage.
  - math: P = I^2R
    note: Power from current and resistance alone. No voltage is needed.
```

```figure
caption: Power from voltage and resistance
steps:
  - math: P = IV \qquad I = \dfrac{V}{R}
    note: The same relationship, rearranged for current instead.
  - math: P = \dfrac{V}{R} \times V
    note: Substitute for the current.
  - math: P = \dfrac{V^2}{R}
    note: Power from voltage and resistance alone. No current is needed.
```

All four forms describe the same power. With current and resistance given, use $P = I^2R$. With voltage and resistance given, use $P = \dfrac{V^2}{R}$. With current and voltage given, use $P = IV$. Choose the form whose two quantities the question gives.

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
      - math: R_T = R_1 + R_2 = 4.0 + 6.0 = 10\ \Omega
        note: The total resistance of a series circuit is the sum of the two.
      - math: I = \dfrac{V}{R_T} = \dfrac{20}{10} = 2.0\ \text{A}
        note: The one current every series component shares.
      - math: P = I^2R = 2.0^2 \times 6.0 = 24\ \text{W}
```

---

## Brightness as power

Brightness is the everyday word for a lamp's power. The faster a lamp converts electrical energy to light, the brighter it is. So to compare the brightness of two lamps, compare their power. A lamp with the larger current is not always the brighter lamp. Its power also depends on the voltage across it.

A lamp's rating is two numbers, a voltage and a power. The power is the rate the lamp converts energy when the voltage across it is the rated voltage. From these two numbers, $P = IV$ gives the current the lamp draws, and $V = IR$ gives its resistance.

```figure
caption: A lamp's rated current and resistance
steps:
  - math: V = 6.0\ \text{V} \qquad P = 3.0\ \text{W}
    note: The lamp's rating is the power it converts at its rated voltage.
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

The rating gives the power at one voltage only. If the voltage across the lamp changes, its power changes. A fault elsewhere in the circuit can change the voltage across a remaining component, and so change its power.

---

## When a lamp blows or a switch opens

When a lamp blows, its filament breaks. No current can pass through the lamp, so its branch of the circuit is open. A switch that opens does the same to its branch. Answer an explanation question about a lamp blowing or a switch opening in a fixed order. State that the supply voltage is fixed. Find what the change does to the total resistance, then to the current, then to the power of each remaining component. The 2024 report names a mistake the 2025 report repeats word for word: candidates "thought that if a component in a circuit changed that all other quantities remained unchanged." The order above rules that out. Each quantity is found from the one before it, never assumed. Both reports' Merit lists name the candidates who "started by correctly stating what happened to the total resistance of a circuit when a component in a circuit was changed". That is the second step in the order.

In a series circuit there is one loop, so every component carries the same current. A change to one resistance changes the total resistance, and so changes the current everywhere in the loop.

```figure
caption: A lamp's resistance drops, in series
steps:
  - note: The supply voltage $V$ is fixed. Nothing in the circuit can change what the supply provides.
  - note: The total resistance $R_T$ decreases. The faulty lamp's resistance drops, and the series total is the sum of every resistance.
  - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R_T}
    note: The fixed voltage over a smaller total resistance drives more current everywhere around the one loop. The current increases.
  - math: P = I^2R
    note: The other lamp's own resistance has not changed, so the larger current alone raises its power. It is brighter.
```

In the combined circuit, a parallel section is in series with a resistor and the source. If one branch of the parallel section opens, the parallel section's own resistance rises. The total resistance, the current, and the voltage across each part all change after that.

```figure
caption: A lamp fails open, in a parallel section
steps:
  - note: The supply voltage $V$ is fixed. Nothing in the circuit can change it.
  - note: The total resistance $R_T$ increases. One branch of the parallel section opens, which raises that section's own resistance, and the total resistance with it.
  - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R_T}
    note: The fixed voltage over a larger total resistance means less current is drawn from the supply.
  - math: V_R = IR
    note: A smaller current means a smaller voltage across the series resistor.
  - math: V_P = V - V_R
    note: Whatever the series resistor no longer takes is left for the parallel section. Its voltage increases.
  - math: P = \dfrac{V_P^2}{R}
    note: The remaining lamp's own resistance is unchanged, so the larger voltage alone raises its power. It is brighter.
```

A component wired directly across the supply, with nothing else in series to take a share of the voltage, behaves differently.

```figure
caption: A lamp fails open, directly across the supply
steps:
  - note: The supply voltage $V$ is fixed, and every branch is connected directly across it. With nothing else in series, each branch's own voltage is the supply voltage.
  - note: The total resistance $R_T$ increases. One branch opens and removes a path, so the combined resistance of what remains is larger.
  - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R_T}
    note: The fixed voltage over a larger total resistance means less total current is drawn from the supply.
  - note: The surviving branch is still connected across the same fixed voltage, and its own resistance has not changed.
  - math: P = \dfrac{V_{other}^2}{R_{other}}
    note: Neither quantity in the surviving branch's own power changed, so its brightness does not change. Only the total current drawn from the supply fell.
```

The three cases share their first two steps and differ at the third. In series, every component carries the one current, so a change anywhere changes the current everywhere. In a parallel section in series with a resistor, the branches share a voltage that depends on the total current, so that voltage changes when a branch fails. Only a branch wired directly across the supply, with nothing in series, keeps its own voltage and its own power when something else in the circuit changes.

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
      - note: The total resistance $R_T$ decreases. The new lamp's own resistance is smaller, and the series total is the sum of both.
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R_T}
        note: The supply voltage is fixed, so a smaller total resistance drives more current around the loop.
      - math: P = I^2R
        note: The resistor's own resistance has not changed, so the larger current alone raises the power it converts.
  - ask: A dimmer resistor is connected in series with two identical headlamps that are connected in parallel with each other, across a ute's $12\ \text{V}$ battery. One headlamp fails and stops working. Use physics principles to explain what happens to the brightness of the other headlamp.
    grade: excellence
    from: "2024"
    working:
      - note: The total resistance $R_T$ increases. One parallel branch is lost, so the parallel section's own resistance rises, and the total resistance rises with it.
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R_T}
        note: The battery voltage is fixed, so a larger total resistance draws less current overall.
      - math: V_{dimmer} = IR
        note: Less current means a smaller voltage across the dimmer resistor.
      - math: V_{lamp} = V - V_{dimmer}
        note: What the dimmer resistor no longer takes is left for the remaining headlamp, so its voltage increases.
      - math: P = \dfrac{V_{lamp}^2}{R}
        note: The headlamp's own resistance is unchanged, so the larger voltage alone raises its power. It is brighter.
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
      - math: \Delta E = 5.4 \times 10^4\ \text{J} \qquad t = 15\ \text{min} = 900\ \text{s}
        note: The time is given in minutes. Power is the energy converted each second.
      - math: P = \dfrac{\Delta E}{t} = \dfrac{5.4 \times 10^4}{900} = 60\ \text{W}
  - ask: Explain why the brightness of two lamps is compared by their power, and not by the current in each alone.
    grade: achieved
    working:
      - math: P = IV
        note: Brightness is the rate a lamp converts electrical energy to light, which is its power.
      - note: Power depends on the voltage across the lamp as well as the current through it. A lamp with the larger current is not the brighter one unless its voltage is known too.
  - ask: A $15\ \Omega$ resistor is connected in series with a lamp of resistance $10\ \Omega$, across a $25\ \text{V}$ supply. Calculate the power converted in the lamp.
    grade: merit
    working:
      - math: R_T = R_1 + R_2 = 15 + 10 = 25\ \Omega
      - math: I = \dfrac{V}{R_T} = \dfrac{25}{25} = 1.0\ \text{A}
      - math: P = I^2R = 1.0^2 \times 10 = 10\ \text{W}
  - ask: A $30\ \Omega$ lamp is connected in parallel with a $60\ \Omega$ resistor, across a $12\ \text{V}$ supply. Calculate the total power converted by the two together.
    grade: merit
    working:
      - math: \dfrac{1}{R_T} = \dfrac{1}{30} + \dfrac{1}{60} \implies R_T = 20\ \Omega
        note: Collapse the parallel pair to one resistance.
      - math: P = \dfrac{V^2}{R_T} = \dfrac{12^2}{20} = 7.2\ \text{W}
        note: Both components share the full supply voltage, so their combined resistance carries it directly.
  - ask: A bach's veranda lighting has two lamps connected in parallel with each other, and this parallel pair connected in series with a single switch to the battery. Explain what happens to the lamps when the switch is opened.
    grade: merit
    working:
      - note: Opening the switch breaks the circuit. The switch is in series with the whole lighting circuit, not with one lamp.
      - math: I = 0
        note: No closed path means no current everywhere in the circuit, in every branch at once.
      - note: Both lamps go out.
  - ask: An air fryer's heating element is represented by a rheostat connected directly across the $240\ \text{V}$ mains. Use physics principles to explain what adjustment to the rheostat's resistance would increase the power output of the element.
    grade: merit
    from: "2025"
    working:
      - note: The supply voltage is fixed at $240\ \text{V}$, and the rheostat is connected directly across it, so the voltage across the rheostat stays at $240\ \text{V}$ whatever its resistance.
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R}
        note: Decreasing the rheostat's resistance increases the current through it at the fixed voltage.
      - math: P = IV
        note: A larger current at the same voltage means a larger power output. Decrease the resistance.
  - ask: A $12\ \Omega$ resistor and a $6.0\ \Omega$ resistor are connected in parallel with each other. This parallel pair is connected in series with a $5.0\ \Omega$ resistor and an $18\ \text{V}$ supply. Calculate the energy converted to heat by the $5.0\ \Omega$ resistor in $3.0$ minutes.
    grade: excellence
    from: "2023"
    working:
      - math: '\begin{gathered} R_1 = 12\ \Omega \qquad R_2 = 6.0\ \Omega \qquad R_3 = 5.0\ \Omega \\[4pt] V = 18\ \text{V} \qquad t = 3.0\ \text{min} = 180\ \text{s} \end{gathered}'
        note: The time is given in minutes. Energy is power multiplied by a time in seconds.
      - math: \dfrac{1}{R_P} = \dfrac{1}{12} + \dfrac{1}{6.0} \implies R_P = 4.0\ \Omega
        note: Collapse the parallel pair to one resistance first.
      - math: R_T = R_P + R_3 = 4.0 + 5.0 = 9.0\ \Omega
      - math: I = \dfrac{V}{R_T} = \dfrac{18}{9.0} = 2.0\ \text{A}
        note: The total current is also the current through the $5.0\ \Omega$ resistor, because it carries the whole circuit's current in series.
      - math: P = I^2R = 2.0^2 \times 5.0 = 20\ \text{W}
      - math: E = Pt = 20 \times 180 = 3.6 \times 10^3\ \text{J}
  - ask: A milking shed's water heater and lamp are connected directly in parallel with each other across the $230\ \text{V}$ mains, with no other component between either of them and the supply. The lamp fails and stops working. Use physics principles to explain the effect this has on the current drawn from the supply, and on the power converted by the water heater.
    grade: excellence
    from: "2025"
    working:
      - note: The total resistance $R_T$ increases. Losing the lamp's branch removes a path for current, so the combined resistance rises.
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R_T}
        note: The mains voltage is fixed, so a larger combined resistance draws less total current from the supply.
      - note: The heater's own voltage and resistance are unchanged. It is still connected directly across the same $230\ \text{V}$ supply, with nothing else in series to take a share of it.
      - math: P = \dfrac{V_{heater}^2}{R_{heater}}
        note: Neither quantity in the heater's own power changed, so the heater keeps converting energy at the same rate, even as the total current falls.
```

---

## Summary

Power is the rate at which energy is converted, $P = \dfrac{\Delta E}{t}$. $P = IV$ is the same rate, built from current as charge per time and voltage as energy per charge. Substituting $V = IR$ gives two more forms, $P = I^2R$ and $P = \dfrac{V^2}{R}$, for a question that gives a resistance. Brightness is power, so to compare two lamps, compare the power each converts, not only the current each carries.

The explanation questions in this module follow one order. The supply voltage is fixed. A change to one component changes the total resistance. That changes the current. Only then does each remaining component's own power change. A full combined-circuit question is built the same way. Collapse the parallel section to one resistance, find the total current, then find the voltage and the power at the component the question asks about.

Module B is complete: current, voltage and resistance defined, combined into series and parallel circuits, and converted into power. Module C turns to the magnetic force on a current, starting with the motor effect.
