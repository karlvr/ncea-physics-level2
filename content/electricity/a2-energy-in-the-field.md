# A2—Energy in the field

---

A1 gave the field between charged plates a strength, $E = \dfrac{V}{d}$, and a force on a charge inside it, $F = Eq$. A force acting through a distance does work. The field does work on every charge that moves through it. Energy transfers from the field to the charge, or from the charge back into the field, depending on which way the charge moves against the force.

That transfer has its own equation, $\Delta E_p = Eqd$. The voltage used to find the field's strength is the same quantity read a different way: energy transferred per unit charge. A charge released from rest makes the field an accelerator. The potential energy the charge loses crossing the plates becomes the kinetic energy it arrives with. The standard sets that final speed as a calculation every year.

---

## Work done crossing the field

A constant force does work $W = Fd$ when it acts through a distance $d$. This is the definition from mechanics, unchanged. Substitute the field's force on a charge, $F = Eq$. The energy transferred when a charge moves a distance $d$ along the field is its change in electric potential energy, $\Delta E_p = Eqd$. The resource sheet carries $\Delta E_p = Eqd$, so a question can quote it. The derivation says which distance $d$ measures.

```figure
caption: A charge crossing the field
steps:
  - math: W = Fd \qquad F = Eq
    note: The work a constant force does over a distance $d$, and the field's force on a charge from A1. The resource sheet carries both.
  - math: \Delta E_p = W
    note: Work done against the field is stored as potential energy, and work done by the field releases it.
  - math: \Delta E_p = Eqd
    note: The energy a charge gains or loses crossing a field, as far as the field extends.
  - math: \Delta E_p = 2.0\times10^{3} \times 4.0\times10^{-6} \times 0.030 = 2.4\times10^{-4}\ \text{J}
    note: A charge of $4.0 \times 10^{-6}\ \text{C}$ crossing a field of $2.0 \times 10^{3}\ \text{V m}^{-1}$ over $0.030\ \text{m}$.
```

Whether that energy is gained or lost depends on which way the charge moves against the force. Moving with the force needs no outside push. The field does work on the charge, and its potential energy becomes motion. Moving against the force takes outside work, which is stored as potential energy. Substitute the charge into $\Delta E_p = Eqd$ as a magnitude. Its sign decided the direction of the force in A1. The direction of the movement, not the sign of the charge, decides the sign of the energy change.

The distance $d$ is measured along the field, not along the path the charge takes. A charge that moves parallel to the plates, the same distance from each throughout, has not moved along the field. Then $d = 0$, so $\Delta E_p = 0$, however far it travels sideways.

```practice
caption: work done crossing the field
questions:
  - ask: A charge of $3.0 \times 10^{-6}\ \text{C}$ moves $0.050\ \text{m}$ along a field of $400\ \text{V m}^{-1}$. Calculate its change in electric potential energy.
    grade: achieved
    working:
      - math: \Delta E_p = Eqd
      - math: \Delta E_p = 400 \times 3.0\times10^{-6} \times 0.050 = 6.0\times10^{-5}\ \text{J}
  - ask: A charge of $4.0 \times 10^{-6}\ \text{C}$ moves $0.020\ \text{m}$ along a field of $900\ \text{V m}^{-1}$. Calculate its change in electric potential energy.
    grade: achieved
    working:
      - math: \Delta E_p = Eqd
      - math: \Delta E_p = 900 \times 4.0\times10^{-6} \times 0.020 = 7.2\times10^{-5}\ \text{J}
  - ask: The plates of a pair are $0.040\ \text{m}$ apart, with a voltage of $300\ \text{V}$ across them. A charge of $2.0 \times 10^{-6}\ \text{C}$ moves the full $0.040\ \text{m}$ from the negative plate to the positive plate. Calculate its change in electric potential energy. The same charge then moves $0.040\ \text{m}$ parallel to the plates, the same distance from each throughout. State its change in electric potential energy this time, and explain why.
    grade: merit
    from: "2023"
    working:
      - math: E = \dfrac{V}{d} = \dfrac{300}{0.040} = 7500\ \text{V m}^{-1}
      - math: \Delta E_p = Eqd = 7500 \times 2.0\times10^{-6} \times 0.040 = 6.0\times10^{-4}\ \text{J}
      - note: Moving parallel to the plates, the distance along the field does not change.
      - math: \Delta E_p = 0\ \text{J}
        note: No displacement along the field means no work done, whatever distance the charge travels sideways.
  - ask: A positive charge is pushed from the negative plate toward the positive plate, against the force on it. Explain whether its electric potential energy increases or decreases.
    grade: merit
    working:
      - note: The force on a positive charge acts along the field, from the positive plate toward the negative plate.
      - note: Pushing the charge toward the positive plate moves it against that force.
      - note: Work must be done on it from outside, so its electric potential energy increases.
```

---

## Voltage as energy per charge

A1 used the voltage across the plates to find the field's strength, $E = \dfrac{V}{d}$, without saying what a voltage is. A voltage is a ratio: the energy transferred per unit charge, $V = \dfrac{\Delta E}{q}$. Rearranged, that gives the energy a charge $q$ transfers when it crosses a voltage $V$. The field relationships of A1 reach the same result, with the distance and the field strength cancelling.

```figure
caption: Voltage as a shortcut
steps:
  - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad \Delta E_p = qV
    note: The resource sheet's own definition of voltage, rearranged for the energy.
  - math: \Delta E_p = Eqd \qquad E = \dfrac{V}{d}
    note: The field relationship from A1, alongside this lesson's work done.
  - math: \Delta E_p = \dfrac{V}{d} \cdot qd = qV
    note: The distance cancels. The energy transferred depends on the voltage crossed, not on how far apart the plates are.
```

A charge that crosses the full voltage across the plates gains or loses that much energy, whether or not the plate separation is known. $E$, $E_p$ and $V$ are three different quantities, each with its own unit, however similar they look on the page.

```figure
caption: Three quantities, three symbols
steps:
  - math: |
      \begin{array}{c|c|c}
      E & E_p & V \\[4pt]
      \textsf{field strength} & \textsf{potential energy} & \textsf{voltage} \\[2pt]
      \text{V m}^{-1} & \text{J} & \text{V}
      \end{array}
    note: Three different quantities with similar symbols. The units tell them apart.
```

```practice
caption: voltage as energy per charge
questions:
  - ask: A charge of $3.0 \times 10^{-6}\ \text{C}$ gains $2.4 \times 10^{-4}\ \text{J}$ of electric potential energy crossing a pair of plates. Calculate the voltage across them.
    grade: achieved
    working:
      - math: V = \dfrac{\Delta E}{q}
      - math: V = \dfrac{2.4\times10^{-4}}{3.0\times10^{-6}} = 80\ \text{V}
  - ask: A charge of $2.0 \times 10^{-6}\ \text{C}$ gains $1.8 \times 10^{-4}\ \text{J}$ of electric potential energy crossing a pair of plates. Calculate the voltage across them.
    grade: achieved
    working:
      - math: V = \dfrac{\Delta E}{q}
      - math: V = \dfrac{1.8\times10^{-4}}{2.0\times10^{-6}} = 90\ \text{V}
  - ask: Calculate the energy transferred to a charge of $4.0 \times 10^{-6}\ \text{C}$ crossing a voltage of $250\ \text{V}$.
    grade: achieved
    working:
      - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad \Delta E_p = qV
      - math: \Delta E_p = 4.0\times10^{-6} \times 250 = 1.0\times10^{-3}\ \text{J}
  - ask: Calculate the energy transferred to a charge of $6.0 \times 10^{-6}\ \text{C}$ crossing a voltage of $150\ \text{V}$.
    grade: achieved
    working:
      - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad \Delta E_p = qV
      - math: \Delta E_p = 6.0\times10^{-6} \times 150 = 9.0\times10^{-4}\ \text{J}
```

---

## The field as an accelerator

A charge released from rest, with only the field's force on it, moves in the direction of that force. All the electric potential energy it loses becomes kinetic energy, $\Delta E_p = E_k$. With $E_k = \dfrac{1}{2}mv^2$, this gives the speed the charge reaches when it has crossed the field. The standard sets this as an electron gun, with the resource sheet's charge and mass of the electron. Weight acts on an electron too, but the electric force on it is many orders of magnitude larger, so the questions say to ignore weight.

```figure
caption: The electron gun
steps:
  - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad \Delta E_p = qV
    note: An electron starts at rest at the negative plate and crosses a voltage of $800\ \text{V}$ to reach the positive plate.
  - math: \Delta E_p = 1.60\times10^{-19} \times 800 = 1.28\times10^{-16}\ \text{J}
    note: The resource sheet's charge of the electron, substituted as a magnitude.
  - math: E_k = \Delta E_p = 1.28\times10^{-16}\ \text{J}
    note: The electron starts from rest, with nothing else acting on it between the plates, so all of this becomes kinetic energy.
  - math: \dfrac{1}{2}mv^2 = 1.28\times10^{-16}
    note: The resource sheet's mass of the electron, $9.11\times10^{-31}\ \text{kg}$, substituted next.
  - math: v^2 = \dfrac{2 \times 1.28\times10^{-16}}{9.11\times10^{-31}} = 2.81\times10^{14}
  - math: v = 1.7\times10^{7}\ \text{m s}^{-1}
```

```practice
caption: the electron gun
questions:
  - ask: An electron gun accelerates an electron from rest through a voltage of $200\ \text{V}$. Calculate its speed when it reaches the positive plate.
    grade: merit
    working:
      - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad \Delta E_p = qV
      - math: \Delta E_p = 1.60\times10^{-19} \times 200 = 3.2\times10^{-17}\ \text{J}
      - math: E_k = \Delta E_p = 3.2\times10^{-17}\ \text{J}
      - math: E_k = \dfrac{1}{2}mv^2 \quad\Rightarrow\quad v = \sqrt{\dfrac{2E_k}{m}}
      - math: v = \sqrt{\dfrac{2\times3.2\times10^{-17}}{9.11\times10^{-31}}} = 8.4\times10^{6}\ \text{m s}^{-1}
  - ask: An electron gun accelerates an electron from rest through a voltage of $3000\ \text{V}$. Calculate its speed when it reaches the positive plate.
    grade: merit
    working:
      - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad \Delta E_p = qV
      - math: \Delta E_p = 1.60\times10^{-19} \times 3000 = 4.8\times10^{-16}\ \text{J}
      - math: E_k = \Delta E_p = 4.8\times10^{-16}\ \text{J}
      - math: E_k = \dfrac{1}{2}mv^2 \quad\Rightarrow\quad v = \sqrt{\dfrac{2E_k}{m}}
      - math: v = \sqrt{\dfrac{2\times4.8\times10^{-16}}{9.11\times10^{-31}}} = 3.2\times10^{7}\ \text{m s}^{-1}
  - ask: An electron accelerated from rest reaches a speed of $1.2 \times 10^{7}\ \text{m s}^{-1}$. Calculate the voltage it crossed.
    grade: merit
    working:
      - math: E_k = \dfrac{1}{2}mv^2 = \dfrac{1}{2} \times 9.11\times10^{-31} \times (1.2\times10^{7})^2 = 6.56\times10^{-17}\ \text{J}
        note: The speed gives the kinetic energy. From rest, that is also the energy the electron gained.
      - math: V = \dfrac{\Delta E}{q}
      - math: V = \dfrac{6.56\times10^{-17}}{1.60\times10^{-19}} = 410\ \text{V}
```

---

## Practice

```practice
questions:
  - ask: A charge of $2.5 \times 10^{-6}\ \text{C}$ moves $0.060\ \text{m}$ along a field of $1000\ \text{V m}^{-1}$. Calculate its change in electric potential energy.
    grade: achieved
    working:
      - math: \Delta E_p = Eqd
      - math: \Delta E_p = 1000 \times 2.5\times10^{-6} \times 0.060 = 1.5\times10^{-4}\ \text{J}
  - ask: A charge crossing a pair of plates gains $5.0 \times 10^{-4}\ \text{J}$ of electric potential energy. If the charge is $2.0 \times 10^{-6}\ \text{C}$, calculate the voltage across the plates.
    grade: achieved
    working:
      - math: V = \dfrac{\Delta E}{q}
      - math: V = \dfrac{5.0\times10^{-4}}{2.0\times10^{-6}} = 250\ \text{V}
  - ask: State what a voltage of $12\ \text{V}$ across a pair of plates means, in terms of energy and charge.
    grade: achieved
    working:
      - math: V = \dfrac{\Delta E}{q}
        note: Voltage is energy transferred per unit charge.
      - note: Each coulomb of charge that crosses the plates gains or loses $12\ \text{J}$ of energy.
  - ask: An electron is pushed from the positive plate toward the negative plate. Explain whether its electric potential energy increases or decreases as it moves.
    grade: merit
    working:
      - note: The force on a negative charge acts opposite to the field, from the negative plate toward the positive plate.
      - note: Pushing the electron toward the negative plate moves it against that force.
      - note: Work must be done on it from outside, so its electric potential energy increases.
  - ask: One electron moves from the negative plate to the positive plate, along the field lines. A second electron moves the same distance parallel to the plates, across the field lines, staying the same distance from each plate. Compare the change in electric potential energy of the two electrons, and explain the difference.
    grade: merit
    from: "2023"
    working:
      - math: \Delta E_p = Eqd
        note: The distance $d$ is measured along the field, not along the path.
      - note: The first electron moves along the field, so $d$ is the full plate separation. The force on it acts along its motion, so work is done and its electric potential energy changes.
      - note: The second electron moves across the field lines, so its distance along the field is zero. The force on it is perpendicular to its motion, so no work is done and its electric potential energy does not change, however far it travels sideways.
  - ask: An electron gun accelerates an electron from rest through a voltage of $2.4\ \text{kV}$. Calculate the electron's speed when it reaches the positive plate.
    grade: merit
    working:
      - math: '\begin{gathered} V = 2.4\ \text{kV} = 2.4\times10^{3}\ \text{V} \\[4pt] q = 1.60\times10^{-19}\ \text{C} \qquad m = 9.11\times10^{-31}\ \text{kg} \end{gathered}'
        note: The voltage is given in kilovolts. The charge and the mass of the electron come from the resource sheet.
      - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad \Delta E_p = qV
      - math: \Delta E_p = 1.60\times10^{-19} \times 2.4\times10^{3} = 3.84\times10^{-16}\ \text{J}
      - math: E_k = \Delta E_p = 3.84\times10^{-16}\ \text{J}
      - math: E_k = \dfrac{1}{2}mv^2 \quad\Rightarrow\quad v = \sqrt{\dfrac{2E_k}{m}}
      - math: v = \sqrt{\dfrac{2\times3.84\times10^{-16}}{9.11\times10^{-31}}} = 2.9\times10^{7}\ \text{m s}^{-1}
  - ask: A charge of $1.0 \times 10^{-6}\ \text{C}$ gains $5.0 \times 10^{-5}\ \text{J}$ of electric potential energy crossing a field of $2000\ \text{V m}^{-1}$. Calculate the distance it moves.
    grade: merit
    working:
      - math: \Delta E_p = Eqd
      - math: 5.0\times10^{-5} = 2000 \times 1.0\times10^{-6} \times d
        note: Substitute what is known, and solve for $d$ instead of $\Delta E_p$.
      - math: d = \dfrac{5.0\times10^{-5}}{2.0\times10^{-3}} = 0.025\ \text{m}
  - ask: The plates of an electron gun are $0.040\ \text{m}$ apart, with a voltage of $500\ \text{V}$ across them. An electron is released from rest at the negative plate. Calculate its speed when it reaches the positive plate.
    grade: excellence
    from: "2024"
    working:
      - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad \Delta E_p = qV
        note: Released at the negative plate, the electron crosses the full voltage across the plates. The separation is given, but the energy does not need it.
      - math: \Delta E_p = 1.60\times10^{-19} \times 500 = 8.0\times10^{-17}\ \text{J}
      - math: E_k = \Delta E_p = 8.0\times10^{-17}\ \text{J}
      - math: E_k = \dfrac{1}{2}mv^2 \quad\Rightarrow\quad v = \sqrt{\dfrac{2E_k}{m}}
      - math: v = \sqrt{\dfrac{2\times8.0\times10^{-17}}{9.11\times10^{-31}}} = 1.3\times10^{7}\ \text{m s}^{-1}
  - ask: A charged droplet in an inkjet printer has a mass of $2.00 \times 10^{-11}\ \text{kg}$ and carries $5.00 \times 10^{9}$ excess electrons. Released from rest at the negative plate, it crosses a voltage of $2.00 \times 10^{3}\ \text{V}$ to the positive plate. Calculate its speed as it reaches the positive plate.
    grade: excellence
    from: "2025"
    working:
      - math: q = 5.00\times10^{9} \times 1.60\times10^{-19} = 8.00\times10^{-10}\ \text{C}
        note: The charge comes from the number of excess electrons, each carrying the resource sheet's charge.
      - math: V = \dfrac{\Delta E}{q} \quad\Rightarrow\quad \Delta E_p = qV
      - math: \Delta E_p = 8.00\times10^{-10} \times 2.00\times10^{3} = 1.60\times10^{-6}\ \text{J}
      - math: E_k = \Delta E_p = 1.60\times10^{-6}\ \text{J}
      - math: E_k = \dfrac{1}{2}mv^2 \quad\Rightarrow\quad v = \sqrt{\dfrac{2E_k}{m}}
      - math: v = \sqrt{\dfrac{2\times1.60\times10^{-6}}{2.00\times10^{-11}}} = 4.00\times10^{2}\ \text{m s}^{-1}
```

---

## Summary

Moving a charge through a field transfers energy, $\Delta E_p = Eqd$. A voltage is that transfer per unit charge, $V = \dfrac{\Delta E}{q}$. So $\Delta E_p = qV$ whenever the voltage crossed is known, without the field strength or the plate separation. Which way the energy moves depends on the charge's direction against the force on it. With the force, potential energy becomes motion. Against it, work stores potential energy.

A charge released from rest under the field's force alone converts all the potential energy it loses into kinetic energy, $\Delta E_p = E_k$. This is the electron gun, and the standard sets the calculation every year.

Module B uses voltage again, across the components of a circuit instead of across a field. It obeys the same definition: energy transferred per charge, wherever the charge crosses it.
