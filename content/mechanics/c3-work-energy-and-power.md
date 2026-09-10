# C3—Work, energy and power

---

C2 conserved momentum through every collision, and named a quantity that generally is not conserved: kinetic energy. This lesson calculates kinetic energy, and every other form energy takes as a system moves, rises, falls, or compresses: work, potential energy, and power. It closes the standard, and it may use anything before it: A1's motion, B1's forces, B4's springs, and the momentum of C1 and C2. Energy is a second record of a system, alongside momentum, and the exam expects both.

A force does work when it acts through a displacement. The work done on an object is the energy delivered to it. Kinetic energy, potential energy, and power all build on that one idea, force through distance in joules. They name where the delivered energy sits and how fast it arrived.

---

## Work and kinetic energy

### Work

Work is the energy transferred when a force acts through a displacement: $W = Fd$, in joules. Only the part of the force along the displacement does work. Where the force is at an angle $\theta$ to the motion, the working component is $F\cos\theta$. This is the resolving from A2, used again in B1 to split a force into components.

```figure
caption: Work done by an angled pull
steps:
  - math: W = Fd \qquad F_{along} = F\cos\theta
    note: The resource sheet's work done. Only the component of the force along the direction of motion does work.
  - math: W = Fd\cos\theta
    note: A shearer drags a wool bale across the shed floor with a rope, tension $F = 180\ \text{N}$, held at $40^\circ$ above the floor.
  - math: W = 180 \times \cos 40^\circ \times 6.0
    note: The bale moves $d = 6.0\ \text{m}$ in a straight line. Substitute the tension, the angle, and the distance together.
  - math: W = 830\ \text{J}
    note: A force perpendicular to the motion does no work, however large it is. The floor's support force on the bale is one example. Its component along the direction of travel is zero.
```

```practice
caption: work done by a force
questions:
  - ask: A garden trailer is pulled in a straight line by a force of $220\ \text{N}$ over $8.0\ \text{m}$. Calculate the work done on the trailer.
    grade: achieved
    working:
      - math: W = Fd
      - math: W = 220 \times 8.0 = 1800\ \text{J}
  - ask: A wool bale is dragged in a straight line across a shed floor by a force of $190\ \text{N}$ over $5.0\ \text{m}$. Calculate the work done on the bale.
    grade: achieved
    working:
      - math: W = Fd
      - math: W = 190 \times 5.0 = 950\ \text{J}
  - ask: A kayak is dragged up a boat ramp by a winch cable held at $35^\circ$ to the ramp, tension $210\ \text{N}$, over a distance of $7.0\ \text{m}$. Calculate the work done by the cable.
    grade: merit
    working:
      - math: W = Fd\cos\theta
        note: Only the component of the tension along the ramp does work.
      - math: W = 210 \times \cos 35^\circ \times 7.0
      - math: W = 1200\ \text{J}
  - ask: A dinghy is dragged up a boat ramp by a winch cable held at $25^\circ$ to the ramp, tension $260\ \text{N}$, over a distance of $9.0\ \text{m}$. Calculate the work done by the cable.
    grade: merit
    working:
      - math: W = Fd\cos\theta
        note: Only the component of the tension along the ramp does work.
      - math: W = 260 \times \cos 25^\circ \times 9.0
      - math: W = 2100\ \text{J}
```

### Kinetic energy

The work done by the net force on an object changes its kinetic energy: $W = \Delta E_k$, where $E_k = \tfrac12mv^2$, in joules. This is the work-energy theorem. It connects force and distance directly to speed, without the acceleration or the time that A1's equations need.

```figure
caption: Braking force from the work-energy theorem
steps:
  - math: W = \Delta E_k = \tfrac12mv_i^2
    note: A mountain biker of mass $68\ \text{kg}$, moving at $v_i = 8.5\ \text{m s}^{-1}$, brakes to a stop over $d = 12\ \text{m}$ of loose gravel. All the kinetic energy is removed by the work the braking force does.
  - math: \tfrac12 \times 68 \times 8.5^2 = F \times 12
    note: The work done by the braking force equals the kinetic energy lost. Substitute before you rearrange for the force.
  - math: F = 200\ \text{N}
    note: The average force the brakes and the gravel together exert on the rider.
```

```practice
caption: kinetic energy and the work-energy theorem
questions:
  - ask: A $0.16\ \text{kg}$ hockey ball moves at $24\ \text{m s}^{-1}$. Calculate its kinetic energy.
    grade: achieved
    working:
      - math: E_k = \tfrac12mv^2
      - math: E_k = \tfrac12 \times 0.16 \times 24^2 = 46\ \text{J}
  - ask: A $0.16\ \text{kg}$ cricket ball moves at $26\ \text{m s}^{-1}$. Calculate its kinetic energy.
    grade: achieved
    working:
      - math: E_k = \tfrac12mv^2
      - math: E_k = \tfrac12 \times 0.16 \times 26^2 = 54\ \text{J}
  - ask: A $1200\ \text{kg}$ ute travelling at $20\ \text{m s}^{-1}$ brakes with an average force of $6000\ \text{N}$. Calculate the distance it travels before stopping.
    grade: merit
    working:
      - math: Fd = \tfrac12mv_i^2
        note: The work done by the braking force removes all the kinetic energy.
      - math: 6000 \times d = \tfrac12 \times 1200 \times 20^2
      - math: d = 40\ \text{m}
  - ask: A $1400\ \text{kg}$ ute travelling at $18\ \text{m s}^{-1}$ brakes with an average force of $6300\ \text{N}$. Calculate the distance it travels before stopping.
    grade: merit
    working:
      - math: Fd = \tfrac12mv_i^2
        note: The work done by the braking force removes all the kinetic energy.
      - math: 6300 \times d = \tfrac12 \times 1400 \times 18^2
      - math: d = 36\ \text{m}
```

Work sets kinetic energy directly, without time. The two braking questions show the gain: the stopping distance follows from the force and the speed alone. A crumple zone reads the same way in energy terms as in C1's impulse terms. The same kinetic energy removed over a longer distance needs a smaller force.

---

## Potential energy

Work can store energy as well as deliver it to motion. Raise an object, or compress a spring, and the work done on it does not appear as kinetic energy. It is stored as potential energy, and can be recovered in full if nothing else removes it first.

### Gravitational potential energy

To raise a mass $m$ through a height $\Delta h$ takes a force at least equal to its weight $mg$, acting through that height. The work done, $mg\Delta h$, is stored as gravitational potential energy: $\Delta E_p = mg\Delta h$. The height gained sets it. A track that zigzags up a hill stores the same $E_p$ at the top as one that climbs straight up, because both gain the same height for the same weight.

```figure
caption: Gravitational potential energy gained on a climb
steps:
  - math: \Delta E_p = mg\Delta h
    note: A tramper, mass $78\ \text{kg}$ with their pack, climbs a track that gains $340\ \text{m}$ of elevation to reach a hut.
  - math: \Delta E_p = 78 \times 9.8 \times 340
  - math: \Delta E_p = 2.6 \times 10^5\ \text{J}
```

### Elastic potential energy in a spring

B4 gives the same result for a spring. Stretching or compressing it a distance $x$ against $F = -kx$ stores $E_p = \tfrac12kx^2$, the area under the force–extension graph. Nothing changes here. A compressed or stretched spring holds energy as a raised mass does, ready to be released as work.

```figure
caption: Elastic potential energy in a compressed spring
steps:
  - math: E_p = \tfrac12kx^2
    note: A ute's suspension spring, spring constant $k = 1.8 \times 10^4\ \text{N m}^{-1}$, compresses $x = 0.045\ \text{m}$ under a heavy load.
  - math: E_p = \tfrac12 \times 1.8\times10^4 \times 0.045^2
  - math: E_p = 18\ \text{J}
```

```practice
caption: potential energy
questions:
  - ask: A $0.095\ \text{kg}$ kiwifruit hangs $1.8\ \text{m}$ above the ground on the vine. Calculate its gravitational potential energy relative to the ground.
    grade: achieved
    working:
      - math: \Delta E_p = mg\Delta h
      - math: \Delta E_p = 0.095 \times 9.8 \times 1.8 = 1.7\ \text{J}
  - ask: A $0.11\ \text{kg}$ apple hangs $2.2\ \text{m}$ above the ground on the tree. Calculate its gravitational potential energy relative to the ground.
    grade: achieved
    working:
      - math: \Delta E_p = mg\Delta h
      - math: \Delta E_p = 0.11 \times 9.8 \times 2.2 = 2.4\ \text{J}
  - ask: A trolley launcher's spring has a spring constant of $250\ \text{N m}^{-1}$. Calculate the extension needed to store $4.5\ \text{J}$ of elastic potential energy.
    grade: merit
    working:
      - math: E_p = \tfrac12kx^2
      - math: 4.5 = \tfrac12 \times 250 \times x^2
      - math: x = 0.19\ \text{m}
  - ask: A trolley launcher's spring has a spring constant of $320\ \text{N m}^{-1}$. Calculate the extension needed to store $6.4\ \text{J}$ of elastic potential energy.
    grade: merit
    working:
      - math: E_p = \tfrac12kx^2
      - math: 6.4 = \tfrac12 \times 320 \times x^2
      - math: x = 0.20\ \text{m}
  - ask: A cyclist riding into a spring-loaded safety barrier at the end of a BMX track compresses it a distance $x$. Assuming all the cyclist's kinetic energy transfers to the spring, state and justify what would happen to the compression distance if the cyclist's speed doubled.
    grade: merit
    from: "2025"
    working:
      - math: \tfrac12mv^2 = \tfrac12kx^2
        note: All the kinetic energy becomes elastic potential energy, so the two are equal.
      - math: x = v\sqrt{\dfrac{m}{k}}
        note: Rearranged, $x$ is directly proportional to $v$. The mass and the spring constant do not change.
      - note: Doubling the speed therefore doubles the compression distance.
```

---

## Conservation of energy

Where no force removes energy from a system, the total of its kinetic and potential energy stays the same as it changes form: $E_{k,i} + E_{p,i} = E_{k,f} + E_{p,f}$. A falling object exchanges $E_p$ for $E_k$. A spring that launches a mass exchanges its own $E_p$ for the mass's $E_k$, and then for the mass's $E_p$ as it rises. C2 said that a collision does not generally conserve kinetic energy, without saying where the energy goes. Friction, air resistance, and the deformation in a collision all remove energy, and convert it to heat and sound. The equation above balances only once the energy lost as heat or sound is written back in on one side.

```figure
caption: A free fall, energy against motion
steps:
  - math: E_{p,i} = E_{k,f}
    note: A kiwifruit falls from a vine $1.8\ \text{m}$ above the ground. Ignoring air resistance, all the gravitational potential energy it loses becomes kinetic energy.
  - math: mgh = \tfrac12mv^2
    note: The mass cancels. Every object that falls from the same height, with no air resistance, reaches the same speed.
  - math: v = \sqrt{2 \times 9.8 \times 1.8} = 5.9\ \text{m s}^{-1}
    note: A1's $v_f^2 = v_i^2 + 2ad$, with $a=g$ and $v_i=0$, gives the same speed. The energy method and the motion method describe the same fall, and agree.
```

Where a force such as friction acts, the equation needs a loss term. The height and the final speed together say how much energy left.

```figure
caption: Energy lost to friction on a ramp
steps:
  - math: E_{p,i} = E_{k,f} + E_{\text{lost}}
    note: A trolley of kiwifruit crates, total mass $42\ \text{kg}$, is released from rest at the top of a packhouse ramp. The top is $2.4\ \text{m}$ higher than the bottom, and the trolley reaches the bottom at $5.0\ \text{m s}^{-1}$.
  - math: 42 \times 9.8 \times 2.4 = \tfrac12 \times 42 \times 5.0^2 + E_{\text{lost}}
  - math: E_{\text{lost}} = 460\ \text{J}
    note: The trolley's wheels and the ramp surface convert this much gravitational potential energy to heat before the bottom.
```

```practice
caption: conservation of energy
questions:
  - ask: A tramper drops a water bottle, mass $0.75\ \text{kg}$, from a bridge $12\ \text{m}$ above a river. Calculate its speed just before it hits the water, ignoring air resistance.
    grade: achieved
    working:
      - math: mgh = \tfrac12mv^2
        note: The mass cancels, as it did for the kiwifruit. Every falling object reaches the same speed from the same height.
      - math: v = \sqrt{2 \times 9.8 \times 12}
      - math: v = 15\ \text{m s}^{-1}
  - ask: A $0.045\ \text{kg}$ set of keys falls from a pocket on a bridge, dropping $18\ \text{m}$ to a river below. Calculate their speed just before they hit the water, ignoring air resistance.
    grade: achieved
    working:
      - math: mgh = \tfrac12mv^2
      - math: v = \sqrt{2 \times 9.8 \times 18}
      - math: v = 19\ \text{m s}^{-1}
  - ask: A $25\ \text{kg}$ crate slides down a loading ramp $1.5\ \text{m}$ high, reaching the bottom at $3.8\ \text{m s}^{-1}$. Calculate the energy converted to heat by friction on the way down.
    grade: merit
    working:
      - math: E_{p,i} = E_{k,f} + E_{\text{lost}}
      - math: 25 \times 9.8 \times 1.5 = \tfrac12 \times 25 \times 3.8^2 + E_{\text{lost}}
      - math: E_{\text{lost}} = 190\ \text{J}
  - ask: A $30\ \text{kg}$ crate slides down a loading ramp $1.8\ \text{m}$ high, reaching the bottom at $4.2\ \text{m s}^{-1}$. Calculate the energy converted to heat by friction on the way down.
    grade: merit
    working:
      - math: E_{p,i} = E_{k,f} + E_{\text{lost}}
      - math: 30 \times 9.8 \times 1.8 = \tfrac12 \times 30 \times 4.2^2 + E_{\text{lost}}
      - math: E_{\text{lost}} = 260\ \text{J}
```

---

## Power

Power is the rate at which energy is transferred, or work is done: $P = \dfrac{W}{t}$, in watts, one joule per second. Two systems can do the same work in very different times. A run to the same height takes less time than a walk, and delivers more power.

```figure
caption: Average power on a climb
steps:
  - math: P = \dfrac{W}{t}
    note: A competitor in a stair-climb event, mass $68\ \text{kg}$, climbs a stairwell that gains $45\ \text{m}$ of height in $210\ \text{s}$.
  - math: P = \dfrac{68 \times 9.8 \times 45}{210}
    note: The work done against gravity, from $\Delta E_p = mg\Delta h$, divided by the time it took.
  - math: P = 140\ \text{W}
```

The 2024 report notes that candidates "struggled with more complex explanations, particularly in relation to work and power". The three quantities are easy to calculate separately and easy to confuse in a comparison. Two tracks to the same hut at the same height do the same work against gravity, $W = mg\Delta h$, whichever way they climb. The height gained fixes it, not the path. A short, steep track needs a larger force, because the same work is done over a shorter distance. A long, gentle track needs less force, spread over more distance. Power depends on time, not distance. The track climbed faster delivers more power, whichever one it is.

```practice
caption: power
questions:
  - ask: A jet boat's engine does $4.5 \times 10^5\ \text{J}$ of work accelerating the boat in $30\ \text{s}$. Calculate the average power delivered.
    grade: achieved
    working:
      - math: P = \dfrac{W}{t}
      - math: P = \dfrac{4.5\times10^5}{30} = 15\,000\ \text{W}
  - ask: A jet boat's engine does $5.4 \times 10^5\ \text{J}$ of work accelerating the boat in $45\ \text{s}$. Calculate the average power delivered.
    grade: achieved
    working:
      - math: P = \dfrac{W}{t}
      - math: P = \dfrac{5.4\times10^5}{45} = 12\,000\ \text{W}
  - ask: A tramper can reach a hut at the same height by a short, steep track or a longer, gentle track, reaching the hut in less time on the steep track. Compare the two tracks by considering the work done, the force required, and the power output.
    grade: excellence
    from: "2024"
    working:
      - math: W = \Delta E_p = mg\Delta h
        note: The height gained is the same by either track, so the work done against gravity is the same.
      - note: The same work is spread over the steep track's shorter distance, so from $W = Fd$ the steep track needs the larger average force.
      - math: P = \dfrac{W}{t}
        note: The work is equal on both tracks, but the steep track takes less time.
      - note: The steep track therefore needs more force and delivers more power. The gentle track needs less of each, for the same total work.
```

---

## Practice

```practice
questions:
  - ask: A mountain bike and rider, total mass $82\ \text{kg}$, travel at $6.5\ \text{m s}^{-1}$. Calculate their kinetic energy.
    grade: achieved
    working:
      - math: E_k = \tfrac12mv^2
      - math: E_k = \tfrac12 \times 82 \times 6.5^2 = 1700\ \text{J}
  - ask: A garden trailer is pulled by a rope held at $20^\circ$ above the horizontal, tension $150\ \text{N}$, over a distance of $10\ \text{m}$. Calculate the work done by the tension.
    grade: achieved
    working:
      - math: W = Fd\cos\theta
      - math: W = 150 \times \cos 20^\circ \times 10
      - math: W = 1400\ \text{J}
  - ask: A tramper carries a pack along a flat track at a constant speed. Explain why the upward force from the shoulder straps does no work on the pack.
    grade: achieved
    working:
      - math: W = Fd\cos\theta
        note: Only the component of a force along the displacement does work.
      - note: The straps' force is vertical and the pack's displacement is horizontal, so the angle between them is $90^\circ$ and $\cos 90^\circ = 0$. The force does no work, however far the tramper walks.
  - ask: A packhouse conveyor motor raises a bin of kiwifruit weighing $450\ \text{N}$ through $2.2\ \text{m}$ in $6.0\ \text{s}$. Calculate the power output of the motor.
    grade: merit
    working:
      - math: W = Fd = 450 \times 2.2 = 990\ \text{J}
      - math: P = \dfrac{W}{t} = \dfrac{990}{6.0}
      - math: P = 170\ \text{W}
  - ask: A jet boat, total mass $650\ \text{kg}$, cuts its engine while moving at $12\ \text{m s}^{-1}$ and coasts to a stop over $40\ \text{m}$ of open water. Calculate the average drag force acting on it.
    grade: merit
    working:
      - math: Fd = \tfrac12mv_i^2
      - math: F \times 40 = \tfrac12 \times 650 \times 12^2
      - math: F = 1200\ \text{N}
  - ask: A mountain biker, total mass $75\ \text{kg}$ with the bike, coasts down a hill $18\ \text{m}$ high, reaching the bottom at $15\ \text{m s}^{-1}$. Calculate the energy converted to heat and air resistance on the way down.
    grade: merit
    working:
      - math: E_{p,i} = E_{k,f} + E_{\text{lost}}
      - math: 75 \times 9.8 \times 18 = \tfrac12 \times 75 \times 15^2 + E_{\text{lost}}
      - math: E_{\text{lost}} = 4800\ \text{J}
  - ask: A ball dropped onto a hard floor bounces back to less than the height it fell from. Explain, in terms of energy, why it does not return to its original height.
    grade: merit
    working:
      - note: Falling, the ball converts gravitational potential energy to kinetic energy. Rising, it converts kinetic energy back to gravitational potential energy.
      - note: In the bounce, the ball deforms against the floor, and some of its kinetic energy is converted to heat and sound. That energy does not return to the ball.
      - note: The ball leaves the floor with less kinetic energy than it arrived with, so $mg\Delta h$ at the top of the bounce is smaller, and the height is lower.
  - ask: Two balls of different mass are dropped from the same height. Use energy to explain why they reach the ground at the same speed, ignoring air resistance.
    grade: merit
    working:
      - math: mgh = \tfrac12mv^2
        note: All the gravitational potential energy each ball loses becomes kinetic energy, because nothing else removes energy from it.
      - math: v = \sqrt{2gh}
        note: The mass cancels from both sides, so the speed depends only on the height and $g$.
      - note: Both balls fall the same height, so both reach the ground at the same speed, whatever their masses.
  - ask: A spring-loaded launcher, spring constant $4500\ \text{N m}^{-1}$, is compressed $0.12\ \text{m}$ and used to fire a $0.30\ \text{kg}$ ball vertically. Calculate the maximum height the ball reaches above the point of release.
    grade: merit
    working:
      - math: E_p = \tfrac12kx^2
      - math: E_p = \tfrac12 \times 4500 \times 0.12^2 = 32\ \text{J}
        note: All of it becomes gravitational potential energy at the top of the flight, where the ball is momentarily at rest.
      - math: 32 = mgh = 0.30 \times 9.8 \times h
      - math: h = 11\ \text{m}
  - ask: Two utes travelling at the same speed brake with the same force and come to a stop. One ute has twice the mass of the other. Explain why the heavier ute takes a longer distance to stop.
    grade: excellence
    working:
      - math: Fd = \tfrac12mv_i^2
        note: The work done by the braking force removes all the kinetic energy.
      - math: d = \dfrac{mv_i^2}{2F}
        note: Rearranged for the distance, with the force and the initial speed fixed and equal for both utes.
      - math: d \propto m
      - note: The heavier ute therefore needs twice the stopping distance for the same braking force and speed.
  - ask: A dodgem car, mass $200\ \text{kg}$ with its rider, moving at $3.0\ \text{m s}^{-1}$, collides with a stationary dodgem car of mass $300\ \text{kg}$, and the two lock together. Calculate the kinetic energy before and after the collision, and state what became of the difference.
    grade: excellence
    working:
      - math: m_1v_{1i} = (m_1+m_2)v_f
        note: Momentum is conserved through the collision, as in C2.
      - math: 200 \times 3.0 = 500 \times v_f
      - math: v_f = 1.2\ \text{m s}^{-1}
        note: Find the combined speed first. The final kinetic energy needs it.
      - math: E_{k,i} = \tfrac12mv_i^2 = \tfrac12 \times 200 \times 3.0^2 = 900\ \text{J}
      - math: E_{k,f} = \tfrac12(m_1+m_2)v_f^2 = \tfrac12 \times 500 \times 1.2^2 = 360\ \text{J}
      - note: The missing $540\ \text{J}$ of kinetic energy became heat, sound, and the deformation of the two cars. The total momentum did not change.
```

---

## Summary

Work is force through distance, $W=Fd$, or $W=Fd\cos\theta$ where the two are not aligned. Work done on an object becomes its kinetic energy, $E_k = \tfrac12mv^2$, or is stored as potential energy. Gravitational potential energy is $\Delta E_p = mg\Delta h$. Elastic potential energy is $E_p = \tfrac12kx^2$, from B4. The total is conserved wherever nothing removes it. The equation balances only once the energy lost as heat, sound, or deformation is written back in. That is the answer C2 left open. Power is the rate of all of it, $P = \dfrac{W}{t}$.

That is the whole of AS91171: motion, force, and energy, three ways of describing the same physical world. Check one against another wherever a question allows it. From here the preparation is the papers themselves, 2023, 2024, and 2025, sat under timed conditions and marked against the schedule for that year.
