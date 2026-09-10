# B1—Current, voltage and resistance

---

Module A followed one charge across the gap between two plates. The field pushed the charge, and the voltage gave the energy it gained, $V = \dfrac{\Delta E}{q}$. A circuit is a closed loop, so a charge does not cross once and stop. A source such as a cell drives the charge around the loop again and again, and gives it energy each time it passes through.

This lesson defines three quantities for a circuit. Current measures how much charge flows each second. Voltage keeps the definition from module A, now across a component. Resistance is new, and connects the two by $V = IR$.

---

## Current

**Current** is the rate at which charge flows past a point in a circuit. It is the charge that passes the point each second. The current $I$ is $I = \dfrac{q}{t}$, where $q$ is the charge in coulombs that passes in the time $t$ in seconds. Its unit is the ampere, $\text{A}$. A current of $1\ \text{A}$ is a flow of $1\ \text{C}$ past the point each second.

```figure
caption: Charge flowing as current
steps:
  - math: q = 1800\ \text{C} \qquad t = 20\ \text{min} = 1200\ \text{s}
    note: A phone charger delivers this charge to a battery in twenty minutes. Current is the charge passing a point each second, so the time must be in seconds.
  - math: I = \dfrac{q}{t}
  - math: I = \dfrac{1800\ \text{C}}{1200\ \text{s}}
  - math: I = 1.5\ \text{A}
```

Current has a direction as well as a size. **Conventional current** is the direction positive charge would move. It flows out of the positive terminal of the source, around the loop, and back into the negative terminal. The convention was fixed before the electron was discovered, and physics has kept it. In a metal wire, electrons carry the charge that moves. Electrons are negative, so they travel the opposite way to conventional current, from the negative terminal to the positive terminal. Every diagram and every rule for current direction in this course uses the conventional direction, not the direction of the electrons.

```practice
caption: charge and current
questions:
  - ask: A kapa haka group's portable speaker draws a current of $2.5\ \text{A}$ from its battery. Calculate the charge that flows through it in $40\ \text{s}$.
    grade: achieved
    working:
      - math: I = \dfrac{q}{t} \quad\Rightarrow\quad q = It
      - math: q = 2.5 \times 40 = 100\ \text{C}
  - ask: A garden irrigation pump draws a current of $3.0\ \text{A}$ from its battery. Calculate the charge that flows through it in $50\ \text{s}$.
    grade: achieved
    working:
      - math: I = \dfrac{q}{t} \quad\Rightarrow\quad q = It
      - math: q = 3.0 \times 50 = 150\ \text{C}
  - ask: A ute's interior light is left on, and $90\ \text{C}$ of charge flows through it in $1.5$ minutes. Calculate the current.
    grade: achieved
    working:
      - math: q = 90\ \text{C} \qquad t = 1.5\ \text{min} = 90\ \text{s}
        note: The time is given in minutes. Current is the charge passing a point each second.
      - math: I = \dfrac{q}{t}
      - math: I = \dfrac{90\ \text{C}}{90\ \text{s}}
      - math: I = 1.0\ \text{A}
  - ask: Conventional current in a circuit is defined as the direction positive charge would move. Explain why this is not the direction the electrons carrying the current actually move, in a metal wire.
    grade: merit
    working:
      - note: Conventional current is a convention fixed before the electron was discovered. It is positive charge flowing from the positive terminal, around the loop, to the negative terminal.
      - note: Electrons carry the charge that moves in a metal wire, and an electron is negative.
      - note: A negative charge moves the opposite way to that convention, so electrons travel from the negative terminal to the positive terminal.
```

A question about current asks for one of two things. One is the charge that passes a point each second, from $I = \dfrac{q}{t}$. The other is the direction of the current, which is always the conventional direction.

---

## Voltage across a component

The voltage across a component is the energy each coulomb of charge gains or loses as it crosses the component. This is the same definition as for a charge crossing the field between two plates, $V = \dfrac{\Delta E}{q}$, where $\Delta E$ is the energy transferred and $q$ is the charge. A source such as a cell gives energy to the charge that passes through it. A cell converts chemical energy into electrical energy. A component such as a lamp or a resistor takes that energy from the charge, and converts it into heat and light.

```figure
caption: Energy transferred across a component
steps:
  - math: V = \dfrac{\Delta E}{q}
    note: The definition of voltage, energy transferred per coulomb, now across a component instead of across a field.
  - math: V = \dfrac{480\ \text{J}}{40\ \text{C}}
    note: A ute's headlight bulb transfers this much energy to light and heat as this much charge flows through it.
  - math: V = 12\ \text{V}
```

The unit of voltage is the volt, $\text{V}$, and $1\ \text{V}$ is $1\ \text{J}$ per coulomb.

```practice
caption: voltage and energy
questions:
  - ask: A phone battery gains $7200\ \text{J}$ of energy while $1440\ \text{C}$ of charge flows into it during charging. Calculate the voltage across the battery.
    grade: achieved
    working:
      - math: V = \dfrac{\Delta E}{q}
      - math: V = \dfrac{7200\ \text{J}}{1440\ \text{C}} = 5.0\ \text{V}
  - ask: A torch is powered by three $1.5\ \text{V}$ cells connected together. They transfer $27\ \text{J}$ of energy to $6.0\ \text{C}$ of charge passing through them. Calculate the voltage across the three cells.
    grade: achieved
    working:
      - math: V = \dfrac{\Delta E}{q}
      - math: V = \dfrac{27\ \text{J}}{6.0\ \text{C}} = 4.5\ \text{V}
  - ask: A ute's $12\ \text{V}$ battery transfers $180\ \text{J}$ of energy to its starter motor. Calculate the charge that flows through the motor.
    grade: achieved
    working:
      - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad q = \dfrac{\Delta E}{V}
      - math: q = \dfrac{180\ \text{J}}{12\ \text{V}} = 15\ \text{C}
  - ask: A marae kitchen's urn is connected to the $230\ \text{V}$ mains, and $10\ \text{C}$ of charge flows through its heating element. Calculate the energy transferred to the element.
    grade: achieved
    working:
      - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad \Delta E = Vq
      - math: \Delta E = 230 \times 10 = 2300\ \text{J}
```

The voltage across a source is the energy each coulomb gains as it passes through the source. The voltage across a component is the energy each coulomb gives up as it crosses the component.

---

## Resistance

**Resistance** is how much a component opposes the flow of charge through it. A component with a large resistance lets only a small current through for a given voltage across it. A component with a small resistance lets a large current through for the same voltage. Its unit is the ohm, $\text{Ω}$. A resistance of $1\ \text{Ω}$ lets a current of $1\ \text{A}$ through when the voltage across it is $1\ \text{V}$. The relationship between the three quantities is $V = IR$. The voltage $V$ across a component equals the current $I$ through it multiplied by its resistance $R$.

```figure
caption: Voltage, current and resistance
steps:
  - math: V = IR
    note: A ute's rear-window demister element has a resistance of $20\ \text{Ω}$, connected to the $12\ \text{V}$ battery.
  - math: 12\ \text{V} = I \times 20\ \text{Ω}
  - math: I = 0.60\ \text{A}
```

$V = IR$ applies to one component at a time. The voltage, the current and the resistance all belong to that one component. Given any two of them, the third follows.

```practice
caption: voltage, current and resistance
questions:
  - ask: A garage door opener's motor has a resistance of $8.0\ \text{Ω}$, connected to a $24\ \text{V}$ supply. Calculate the current in the motor.
    grade: achieved
    working:
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R}
      - math: I = \dfrac{24\ \text{V}}{8.0\ \text{Ω}} = 3.0\ \text{A}
  - ask: A cordless drill's motor has a resistance of $9.0\ \text{Ω}$, connected to an $18\ \text{V}$ battery pack. Calculate the current in the motor.
    grade: achieved
    working:
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R}
      - math: I = \dfrac{18\ \text{V}}{9.0\ \text{Ω}} = 2.0\ \text{A}
  - ask: A security floodlight draws a current of $0.50\ \text{A}$ from a $12\ \text{V}$ supply. Calculate its resistance.
    grade: achieved
    working:
      - math: V = IR \quad\Rightarrow\quad R = \dfrac{V}{I}
      - math: R = \dfrac{12\ \text{V}}{0.50\ \text{A}} = 24\ \text{Ω}
  - ask: An electric kettle draws a current of $10\ \text{A}$ from the $230\ \text{V}$ mains. Calculate its resistance.
    grade: achieved
    working:
      - math: V = IR \quad\Rightarrow\quad R = \dfrac{V}{I}
      - math: R = \dfrac{230\ \text{V}}{10\ \text{A}} = 23\ \text{Ω}
  - ask: A marae kitchen's hot water urn has a heating element of resistance $23\ \text{Ω}$, connected to the $230\ \text{V}$ mains supply. Calculate the charge that flows through the element in $2.5$ minutes.
    grade: merit
    from: "2025"
    working:
      - math: V = 230\ \text{V} \qquad R = 23\ \text{Ω} \qquad t = 2.5\ \text{min} = 150\ \text{s}
        note: The time is given in minutes. Charge is current multiplied by a time in seconds.
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R}
      - math: I = \dfrac{230\ \text{V}}{23\ \text{Ω}} = 10\ \text{A}
      - math: I = \dfrac{q}{t} \quad\Rightarrow\quad q = It
      - math: q = 10 \times 150 = 1500\ \text{C}
```

In a question, first identify the one component that the voltage, the current and the resistance belong to. Then write $V = IR$, substitute the two known quantities, and solve for the third.

---

## Circuit diagrams

A circuit diagram draws each component as a symbol, joined by straight lines for wires. There are no gaps for charge to cross except at an open switch. A cell is a long line and a short line side by side, and the long line is the positive terminal. A battery is two or more cells in a row. A resistor is a small rectangle. A zigzag line means the same component in older diagrams. A lamp is a circle with a cross through it. A switch is a break in the wire, closed by a lever that touches both sides. An ammeter is a circle marked $\text{A}$. A voltmeter is a circle marked $\text{V}$.

The simplest circuit is a battery, a resistor and a lamp in one loop. The loop is a single closed path with no branches. Charge cannot leave the path, and nothing uses charge up. So the current that leaves the battery is the same current that passes through the resistor, through the lamp, and back into the battery. A resistor and a lamp take energy from the charge. They do not take away any of the charge.

An ammeter measures the current that passes through it. So it must carry the same current as the component it measures. It is wired into the loop, in series with that component, so all of the charge that passes through the component passes through the meter too. A voltmeter measures the difference in energy per charge between two points. So it connects across a component, one lead at each end. It is not part of the loop, and the loop stays complete with or without it. An ideal ammeter has no resistance, so it does not change the current it measures. An ideal voltmeter has a very large resistance, so almost no current passes through it.

```practice
caption: reading a circuit
questions:
  - ask: A single loop contains a battery, a switch and a lamp, connected one after another with no branches. State what happens to the current everywhere in the loop when the switch is opened, and why.
    grade: achieved
    working:
      - note: Opening the switch breaks the loop, so there is no longer a complete path for charge to follow.
      - note: The current becomes zero everywhere in the loop, not only at the switch.
  - ask: A circuit has a battery, a resistor and a lamp connected in one loop. Explain why an ammeter measuring the current in the lamp must be connected in series with it, while a voltmeter measuring the voltage across the lamp must be connected in parallel with it.
    grade: merit
    working:
      - note: An ammeter measures the current passing through it, so it must carry the same current as the lamp.
      - note: Wiring it in series makes it part of the loop, so all of the current through the lamp also passes through the meter.
      - note: A voltmeter measures the difference in energy per charge between two points, so it only needs to touch the two ends of the lamp.
      - note: Wiring it in parallel does this without becoming part of the loop, so the loop stays complete with or without the meter.
```

To measure a current, put an ammeter in series, in the path of the current. To measure a voltage, connect a voltmeter in parallel, across the two ends of the component.

---

## Practice

```practice
questions:
  - ask: An electric fence energiser delivers a charge of $0.018\ \text{C}$ in a pulse lasting $3.0\ \text{ms}$. Calculate the current during the pulse.
    grade: achieved
    working:
      - math: q = 0.018\ \text{C} \qquad t = 3.0\ \text{ms} = 0.0030\ \text{s}
        note: The time is given in milliseconds. Current is the charge passing a point each second.
      - math: I = \dfrac{q}{t}
      - math: I = \dfrac{0.018\ \text{C}}{0.0030\ \text{s}} = 6.0\ \text{A}
  - ask: A model railway controller delivers a charge of $0.045\ \text{C}$ in a pulse lasting $9.0\ \text{ms}$. Calculate the current during the pulse.
    grade: achieved
    working:
      - math: q = 0.045\ \text{C} \qquad t = 9.0\ \text{ms} = 0.0090\ \text{s}
        note: The time is given in milliseconds. Current is the charge passing a point each second.
      - math: I = \dfrac{q}{t}
      - math: I = \dfrac{0.045\ \text{C}}{0.0090\ \text{s}} = 5.0\ \text{A}
  - ask: A caravan's water pump has a resistance of $8.0\ \text{Ω}$, connected to the $12\ \text{V}$ battery. Calculate the current in the pump.
    grade: achieved
    working:
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R}
      - math: I = \dfrac{12\ \text{V}}{8.0\ \text{Ω}} = 1.5\ \text{A}
  - ask: A boat's navigation light has a resistance of $20\ \text{Ω}$, connected to a $24\ \text{V}$ battery. Calculate the current in the light.
    grade: achieved
    working:
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R}
      - math: I = \dfrac{24\ \text{V}}{20\ \text{Ω}} = 1.2\ \text{A}
  - ask: State what is meant by a current of $2.0\ \text{A}$ in a wire.
    grade: achieved
    working:
      - math: I = \dfrac{q}{t}
        note: Current is the rate at which charge flows past a point.
      - note: A charge of $2.0\ \text{C}$ passes each point in the wire every second.
  - ask: State what the resistance of a component measures, and give its unit.
    grade: achieved
    working:
      - note: Resistance is the component's opposition to current. For a fixed voltage across it, a component with more resistance carries less current, by $V = IR$.
      - note: Its unit is the ohm, $\text{Ω}$.
  - ask: A security floodlight has a resistance of $115\ \text{Ω}$, connected to the $230\ \text{V}$ mains. Calculate the charge that flows through it in $4.0$ minutes.
    grade: merit
    working:
      - math: V = 230\ \text{V} \qquad R = 115\ \text{Ω} \qquad t = 4.0\ \text{min} = 240\ \text{s}
        note: The time is given in minutes. Charge is current multiplied by a time in seconds.
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R}
      - math: I = \dfrac{230\ \text{V}}{115\ \text{Ω}} = 2.0\ \text{A}
      - math: I = \dfrac{q}{t} \quad\Rightarrow\quad q = It
      - math: q = 2.0 \times 240 = 480\ \text{C}
  - ask: A marae hall's fan heater element has a resistance of $46\ \text{Ω}$, connected to the $230\ \text{V}$ mains. Calculate the charge that flows through it in $5.0$ minutes.
    grade: merit
    working:
      - math: V = 230\ \text{V} \qquad R = 46\ \text{Ω} \qquad t = 5.0\ \text{min} = 300\ \text{s}
        note: The time is given in minutes. Charge is current multiplied by a time in seconds.
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R}
      - math: I = \dfrac{230\ \text{V}}{46\ \text{Ω}} = 5.0\ \text{A}
      - math: I = \dfrac{q}{t} \quad\Rightarrow\quad q = It
      - math: q = 5.0 \times 300 = 1500\ \text{C}
  - ask: A single resistor is connected to a battery of fixed voltage. Explain what happens to the current in the circuit if the resistor is replaced with one of greater resistance.
    grade: merit
    working:
      - math: V = IR
        note: The voltage stays fixed, so a greater resistance gives a smaller current.
      - note: The new resistor has a greater resistance than the old one, and the voltage across it is still set by the battery.
      - note: The current in the circuit decreases.
  - ask: A single lamp is connected to a battery of fixed voltage. Explain what happens to the current in the circuit if the lamp is replaced with one of lower resistance.
    grade: merit
    working:
      - math: V = IR
        note: The voltage stays fixed, so a lower resistance gives a larger current.
      - note: The new lamp has a lower resistance than the old one, and the voltage across it is still set by the battery.
      - note: The current in the circuit increases.
  - ask: A student measures the current on each side of a lamp in a single series loop and expects the second reading to be smaller, because the lamp has used some of the current. Explain why the two readings are the same.
    grade: merit
    working:
      - note: A series loop has one path, so every charge that reaches the lamp passes through it and continues. No charge leaves the loop at the lamp.
      - note: The lamp converts the energy the charge carries into heat and light. It does not convert the charge itself, so the same number of coulombs passes each point every second.
      - note: Current is charge per second, so it is the same on both sides of the lamp. The lamp lowers the energy per charge, which is the voltage across it, not the current.
  - ask: A camper van's water pump motor has a resistance of $6.0\ \text{Ω}$, connected to the $12\ \text{V}$ battery, and runs for $5.0$ minutes. Calculate the energy transferred to the pump.
    grade: excellence
    working:
      - math: V = 12\ \text{V} \qquad R = 6.0\ \text{Ω} \qquad t = 5.0\ \text{min} = 300\ \text{s}
        note: The time is given in minutes. Charge is current multiplied by a time in seconds.
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R}
      - math: I = \dfrac{12\ \text{V}}{6.0\ \text{Ω}} = 2.0\ \text{A}
      - math: I = \dfrac{q}{t} \quad\Rightarrow\quad q = It
      - math: q = 2.0 \times 300 = 600\ \text{C}
      - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad \Delta E = Vq
        note: The energy comes from the definition of voltage, not from a power relationship. The charge found above connects the two.
      - math: \Delta E = 12 \times 600 = 7200\ \text{J} = 7.2\ \text{kJ}
  - ask: A dinghy's bilge pump motor has a resistance of $4.0\ \text{Ω}$, connected to a $12\ \text{V}$ battery, and runs for $2.5$ minutes. Calculate the energy transferred to the pump.
    grade: excellence
    working:
      - math: V = 12\ \text{V} \qquad R = 4.0\ \text{Ω} \qquad t = 2.5\ \text{min} = 150\ \text{s}
        note: The time is given in minutes. Charge is current multiplied by a time in seconds.
      - math: V = IR \quad\Rightarrow\quad I = \dfrac{V}{R}
      - math: I = \dfrac{12\ \text{V}}{4.0\ \text{Ω}} = 3.0\ \text{A}
      - math: I = \dfrac{q}{t} \quad\Rightarrow\quad q = It
      - math: q = 3.0 \times 150 = 450\ \text{C}
      - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad \Delta E = Vq
      - math: \Delta E = 12 \times 450 = 5400\ \text{J} = 5.4\ \text{kJ}
```

---

## Summary

Current is the rate at which charge flows past a point, $I = \dfrac{q}{t}$. Its conventional direction is from the positive terminal of the source, around the loop, to the negative terminal. Voltage is the energy transferred to each coulomb of charge, $V = \dfrac{\Delta E}{q}$, across a component as across the field. A source gives energy to the charge that passes through it. A component takes energy from the charge. Resistance is how much a component opposes current, and $V = IR$ connects the three quantities for one component at a time.

A circuit diagram places a source and components in a closed loop. An ammeter is wired into the loop, so it carries the current it measures. A voltmeter is wired across a component, and is not part of the loop.

Every circuit in this lesson has one battery and one component in a single loop. The circuits ahead put more than one component in the same circuit. How the current and the voltage divide between them depends on whether the components share the same current or the same voltage.
