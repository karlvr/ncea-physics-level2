# A2—Reflection, refraction and superposition

---

A1 described a wave moving freely: amplitude, wavelength, frequency and period, related by $v = f\lambda$ and $f = \dfrac{1}{T}$, and drawn as wavefronts or as rays perpendicular to them. Nothing in that description says what happens when the wave meets a wall, crosses into a different medium, or meets another wave. Those three encounters are this lesson. Reflection sends a wave back the way it came. Refraction lets it continue with a new speed. Superposition is what a wave's displacement does, briefly, wherever it shares a place with another wave.

---

## Reflection at a boundary

Reflection happens when a wave meets a boundary that sends it back into the medium it came from: a wall, a cliff face, a mirror. The wave leaves at the same angle it arrived. Both angles are measured from the **normal**, the line perpendicular to the boundary at the point where the wave strikes it. They are never measured from the surface. The rule holds for any wave, water, sound or light, because it comes from the geometry of the bounce and not from a property of one kind of wave.

```figure
caption: A wave reflecting off a straight boundary
steps:
  - graph:
      domain: [-1.5, 1.5]
      segments:
        - from: [-1.5, 0]
          to: [1.5, 0]
          label: boundary
        - from: [0, 0]
          to: [0, 1.4]
          dashed: true
          label: normal
        - from: [-1.2, 1.2]
          to: [0, 0]
          arrow: true
          label: incident ray
        - from: [0, 0]
          to: [1.2, 1.2]
          arrow: true
          label: reflected ray
    note: Drawn symmetric because the two angles are always equal, whatever angle the wave arrives at. The $45^\circ$ here is not special.
```

The incoming ray's angle from the normal is the **angle of incidence**. The outgoing ray's angle from the normal is the **angle of reflection**. The law of reflection says the two are always equal.

```practice
caption: the law of reflection
questions:
  - ask: A wave in a ripple tank reflects off a straight barrier, striking it at $38^\circ$ to the normal. State the angle of reflection.
    grade: achieved
    working:
      - note: The angle of reflection equals the angle of incidence, both measured from the normal.
      - note: The angle of reflection is $38^\circ$.
  - ask: A wave reflects off a straight breakwater, leaving at $28^\circ$ to the breakwater's surface. Calculate the angle of incidence, measured from the normal.
    grade: merit
    working:
      - math: 90^\circ - 28^\circ = 62^\circ
        note: The normal is perpendicular to the breakwater, so the angle from the normal is what remains of the right angle.
      - note: "The angle of incidence equals the angle of reflection: $62^\\circ$."
```

Reflection changes a wave's direction and, for a pulse, sometimes its phase. It never changes the speed. The wave stays in the medium it arrived in, so it leaves at the speed it arrived.

---

## Phase change on reflection

A pulse is a single disturbance sent along a rope or a spring: one crest, with no repeat behind it. It is drawn as a triangle, a short rise and an equal fall. A pulse shows something about reflection that a continuous wave hides: whether the reflected pulse returns the same side up as it left, or inverted.

```figure
caption: A pulse reflecting off a fixed end
steps:
  - graph:
      domain: [-1, 7]
      xlabel: position along the rope
      ylabel: displacement
      segments:
        - from: [5, -1.2]
          to: [5, 1.2]
          label: fixed end
        - from: [1, 0]
          to: [2, 1]
          color: a
        - from: [2, 1]
          to: [3, 0]
          color: a
    note: A pulse travels right along a rope tied at its far end to a rigid post.
  - graph:
      domain: [-1, 7]
      xlabel: position along the rope
      ylabel: displacement
      segments:
        - from: [5, -1.2]
          to: [5, 1.2]
          label: fixed end
        - from: [2, 0]
          to: [3, -1]
          color: a
        - from: [3, -1]
          to: [4, 0]
          color: a
    note: The rope cannot move at a fixed end, so the pulse is forced onto the opposite side of the rope. It returns inverted, at its original speed.
```

```figure
caption: A pulse reflecting off a free end
steps:
  - graph:
      domain: [-1, 7]
      xlabel: position along the rope
      ylabel: displacement
      segments:
        - from: [5, -1.2]
          to: [5, 1.2]
          label: free end
        - from: [1, 0]
          to: [2, 1]
          color: a
        - from: [2, 1]
          to: [3, 0]
          color: a
    note: The same pulse, now travelling toward an end looped loosely around a ring that can slide.
  - graph:
      domain: [-1, 7]
      xlabel: position along the rope
      ylabel: displacement
      segments:
        - from: [5, -1.2]
          to: [5, 1.2]
          label: free end
        - from: [2, 0]
          to: [3, 1]
          color: a
        - from: [3, 1]
          to: [4, 0]
          color: a
    note: Nothing holds the end at zero displacement, so the pulse reflects upright, the same side up as it arrived.
```

```practice
caption: fixed and free ends
questions:
  - ask: A pulse on a rope reaches an end that is free to slide up and down. State whether the reflected pulse returns upright or inverted.
    grade: achieved
    working:
      - note: Upright. Nothing holds a free end at zero displacement, so the pulse reflects on the side it arrived on.
  - ask: Identical pulses are sent along two separate ropes of the same length. One rope ends at a rigid post, the other at a free ring. Compare the phase of the reflected pulse in each case.
    grade: merit
    working:
      - note: At the fixed end, the rope cannot move, so the reflected pulse is forced onto the opposite side. It is inverted.
      - note: At the free end, nothing holds the rope at zero displacement, so the reflected pulse returns on the side it arrived on. It is upright.
```

Whether a pulse returns inverted or upright depends only on what it reflects off, not on its own height or shape. The same rule holds at a boundary that is not an end, but a change from one rope to another.

---

## Refraction

A rope does not need to end to change what it does to a pulse. It can continue as a different rope, denser or lighter. A water wave crosses in the same way from deep water into shallow. Refraction is a wave's change of speed at such a boundary. The wave continues into the new medium instead of turning back.

For a continuous wave the frequency cannot change at the boundary. The source fixes it: how often a dripper taps the surface, how often a source oscillates. That rate carries into the new medium unchanged. Since $v = f\lambda$ and $f$ is fixed, a wave that slows down must shorten its wavelength. A wave that speeds up lengthens it.

```figure
caption: A wave crossing from deep into shallow water
steps:
  - math: \lambda_{\text{deep}} = 3.0\ \text{cm} = 0.030\ \text{m} \qquad \lambda_{\text{shallow}} = 2.0\ \text{cm} = 0.020\ \text{m}
    note: A tank is deep at one end and shallow at the other. The wavelengths are given in centimetres, and the speed comes out in metres per second.
  - math: f = \dfrac{4}{5.0} = 0.80\ \text{Hz}
    note: A dripper makes four ripples every $5.0\ \text{s}$ at the deep end.
  - math: v_{\text{deep}} = f\lambda = 0.80 \times 0.030 = 0.024\ \text{m s}^{-1}
  - math: v_{\text{shallow}} = f\lambda = 0.80 \times 0.020 = 0.016\ \text{m s}^{-1}
    note: The frequency is the dripper's own rate, unchanged by the depth of water it drives.
```

The amplitude changes too. The wave is slower but carries the same energy, so the water piles higher. The amplitude increases as the wave enters the shallows.

A wave that meets a boundary square-on keeps its direction. Only its speed and wavelength change on the far side. A wave that meets the boundary at an angle changes direction as well. The edge of the wavefront that reaches the new medium first changes speed before the rest of the wavefront does, so the ray bends at the boundary. The angle of the bend follows from the same change in speed. Snell's law, in Module B, turns it into an exact number.

```figure
caption: A ray kinking at a boundary
steps:
  - graph:
      domain: [-1.5, 1.5]
      segments:
        - from: [-1.5, 0]
          to: [1.5, 0]
          label: boundary
        - from: [0, -1.4]
          to: [0, 1.4]
          dashed: true
          label: normal
        - from: [-1.2, 1.2]
          to: [0, 0]
          arrow: true
          label: incident ray
        - from: [0, 0]
          to: [0.4, -1.3]
          arrow: true
          label: refracted ray
    note: The ray meets the boundary at an angle, and bends toward the normal as it enters the slower medium. The change of speed that shortens the wavelength also bends the path.
```

```practice
caption: speed and wavelength across a boundary
questions:
  - ask: A wave in deep water has frequency $2.5\ \text{Hz}$ and wavelength $0.16\ \text{m}$. It crosses into shallow water, where its wavelength shortens to $0.10\ \text{m}$. Calculate the speed of the wave in the shallow water.
    grade: achieved
    working:
      - math: v = f\lambda = 2.5 \times 0.10 = 0.25\ \text{m s}^{-1}
        note: The frequency does not change at the boundary, so the deep-water value is used directly.
  - ask: A wave in deep water travels at $0.40\ \text{m s}^{-1}$ with wavelength $0.20\ \text{m}$. It crosses into shallow water, where its speed drops to $0.24\ \text{m s}^{-1}$. Calculate the wavelength of the wave in the shallow water.
    grade: merit
    working:
      - math: f = \dfrac{v}{\lambda} = \dfrac{0.40}{0.20} = 2.0\ \text{Hz}
        note: Find the frequency from the deep-water values. It is the one quantity that crosses the boundary unchanged.
      - math: \lambda_{\text{shallow}} = \dfrac{v_{\text{shallow}}}{f} = \dfrac{0.24}{2.0} = 0.12\ \text{m}
  - ask: Explain why the frequency of a wave does not change when it crosses from deep water into shallow water.
    grade: merit
    working:
      - note: The source sets the frequency. How often the water rises and falls is decided by whatever generates the wave, not by the water it later moves through.
      - note: Shallow water changes how quickly the water can restore itself. That changes the wave's speed, and nothing about its source.
      - note: With $f$ fixed, $v = f\lambda$ forces the wavelength to change to match the new speed. The wavelength changes, and the frequency cannot.
```

A single pulse has no wavelength or frequency to compare, so refraction shows only as a change of speed. When a pulse crosses from a less dense rope into a denser one, the transmitted part continues more slowly. The reflected part returns inverted, because the denser rope behaves like a fixed end. When a pulse crosses into a less dense rope, the transmitted part speeds up and the reflected part returns upright, as from a free end.

```figure
caption: A pulse crossing a boundary into a denser rope
steps:
  - graph:
      domain: [-4.5, 3]
      xlabel: position along the rope
      ylabel: displacement
      segments:
        - from: [1, -1.2]
          to: [1, 1.2]
          dashed: true
          label: boundary
        - from: [-3, 0]
          to: [-2, 1]
          color: a
        - from: [-2, 1]
          to: [-1, 0]
          color: a
    note: A pulse travels right along a less dense rope toward a join with a denser rope.
  - graph:
      domain: [-4.5, 3]
      xlabel: position along the rope
      ylabel: displacement
      segments:
        - from: [1, -1.2]
          to: [1, 1.2]
          dashed: true
          label: boundary
        - from: [-4, 0]
          to: [-3, -0.6]
          color: a
          label: reflected pulse
        - from: [-3, -0.6]
          to: [-2, 0]
          color: a
        - from: [1.5, 0]
          to: [2, 0.6]
          color: b
          label: transmitted pulse
        - from: [2, 0.6]
          to: [2.5, 0]
          color: b
    note: The reflected pulse returns inverted, at the original, faster speed. The transmitted pulse continues upright, more slowly, in the denser rope. It has covered less distance in the same time.
```

A boundary between two ropes therefore does both things a boundary can do to a wave. Part of the pulse reflects, with a phase set by which side is denser. Part refracts, and continues at a new speed.

---

## Superposition

Reflection and refraction are both about a wave meeting a boundary. Superposition is what happens where a wave meets another wave in the same rope, the same water, or the same air at the same time. Where the two overlap, the displacement $y$ at each point is $y = y_1 + y_2$, the sum of the displacements $y_1$ and $y_2$ that each wave alone would put there. The sum is algebraic, so a crest and a trough partly cancel.

```figure
caption: Constructive superposition of two pulses
steps:
  - graph:
      domain: [-5, 5]
      xlabel: position along the rope
      ylabel: displacement
      segments:
        - from: [-4, 0]
          to: [-3, 1]
          color: a
        - from: [-3, 1]
          to: [-2, 0]
          color: a
        - from: [2, 0]
          to: [3, 0.6]
          color: b
        - from: [3, 0.6]
          to: [4, 0]
          color: b
    note: Two pulses, of height 1 and height 0.6, travel toward each other along the same side of the rope.
  - graph:
      domain: [-5, 5]
      xlabel: position along the rope
      ylabel: displacement
      segments:
        - from: [-1, 0]
          to: [0, 1.6]
        - from: [0, 1.6]
          to: [1, 0]
    note: At the instant of complete overlap the rope's displacement is the sum of the two pulses' own heights, $1 + 0.6 = 1.6$.
  - graph:
      domain: [-5, 5]
      xlabel: position along the rope
      ylabel: displacement
      segments:
        - from: [2, 0]
          to: [3, 1]
          color: a
        - from: [3, 1]
          to: [4, 0]
          color: a
        - from: [-4, 0]
          to: [-3, 0.6]
          color: b
        - from: [-3, 0.6]
          to: [-2, 0]
          color: b
    note: Each pulse continues afterward as it was before the meeting, as though the other pulse had not been there.
```

Two pulses on the same side of the rope add to a taller pulse while they overlap. This is **constructive** superposition. Two pulses on opposite sides add to something shorter than the taller pulse alone. If they are equal and opposite, they cancel completely for an instant. This is **destructive** superposition.

```figure
caption: Destructive superposition of two pulses
steps:
  - graph:
      domain: [-5, 5]
      xlabel: position along the rope
      ylabel: displacement
      segments:
        - from: [-4, 0]
          to: [-3, 1]
          color: a
        - from: [-3, 1]
          to: [-2, 0]
          color: a
        - from: [2, 0]
          to: [3, -1]
          color: b
        - from: [3, -1]
          to: [4, 0]
          color: b
    note: A pulse and an equal, inverted pulse travel toward each other.
  - graph:
      domain: [-5, 5]
      xlabel: position along the rope
      ylabel: displacement
      segments:
        - from: [-1, 0]
          to: [1, 0]
    note: The crest and the trough cancel exactly where they overlap, $1 + (-1) = 0$. The rope is momentarily flat, though each pulse's energy is still passing through.
  - graph:
      domain: [-5, 5]
      xlabel: position along the rope
      ylabel: displacement
      segments:
        - from: [2, 0]
          to: [3, 1]
          color: a
        - from: [3, 1]
          to: [4, 0]
          color: a
        - from: [-4, 0]
          to: [-3, -1]
          color: b
        - from: [-3, -1]
          to: [-2, 0]
          color: b
    note: Both pulses reappear unchanged once they separate.
```

```practice
caption: adding displacements
questions:
  - ask: Two pulses of height $3.0\ \text{cm}$ and $4.5\ \text{cm}$ travel toward each other along the same side of a rope. Calculate the rope's displacement at the instant they completely overlap.
    grade: achieved
    working:
      - math: y = y_1 + y_2 = 3.0 + 4.5 = 7.5\ \text{cm}
        note: Superposition. The rope's displacement is the sum of the two pulses' own displacements.
  - ask: A pulse of height $5.0\ \text{cm}$ and a pulse of height $-3.0\ \text{cm}$ travel toward each other along a rope. Calculate the rope's displacement at the instant of complete overlap, and state whether the superposition is constructive or destructive.
    grade: merit
    working:
      - math: y = y_1 + y_2 = 5.0 + (-3.0) = 2.0\ \text{cm}
        note: Displacements add algebraically, so the inverted pulse's height carries a negative sign.
      - note: Destructive. The combined height is smaller than the taller pulse alone. The trough has partly cancelled the crest.
  - ask: Two identical pulses travel toward each other along a rope and pass through each other. Explain why each pulse has the same height and shape after passing through as it did before.
    grade: merit
    working:
      - note: While the pulses overlap, the rope's displacement at any point is the sum of the two pulses' own displacements there.
      - note: The addition happens only while the pulses share the same stretch of rope. It changes what is seen there, not what either pulse is.
      - note: Once the pulses no longer overlap, each has its own height and shape again, as before they met.
```

Superposition is the one encounter in this lesson where neither wave is changed by what it meets. The meeting is temporary, and each wave leaves it unchanged, whether it built a bigger crest or briefly flattened the rope.

---

## Practice

```practice
questions:
  - ask: A wave in a ripple tank reflects off a straight barrier, striking it at $55^\circ$ to the normal. State the angle of reflection.
    grade: achieved
    working:
      - note: The angle of reflection equals the angle of incidence, both measured from the normal.
      - note: The angle of reflection is $55^\circ$.
  - ask: A pulse on a rope reflects off an end that is tied to a rigid post. State whether the reflected pulse is upright or inverted compared with the incident pulse.
    grade: achieved
    working:
      - note: Inverted. A fixed end cannot move, so the reflected pulse is forced onto the opposite side of the rope.
  - ask: Water waves travel along a tank from its deep end to its shallow end, and their wavelength shortens as they go. Name the phenomenon responsible.
    grade: achieved
    from: "2024"
    working:
      - note: Refraction. The waves change speed as the depth changes.
  - ask: A Wi-Fi signal slows down as it passes from air into a wall. Describe how its frequency changes as it crosses the boundary, and why.
    grade: achieved
    from: "2025"
    working:
      - note: The frequency does not change.
      - note: The source sets the frequency, and the wall changes only the speed. With $v = f\lambda$ and $f$ fixed, the wavelength shortens instead.
  - ask: Two pulses of height $3.0\ \text{cm}$ and $4.0\ \text{cm}$ travel toward each other along the same side of a rope. Calculate the rope's displacement at the instant they completely overlap.
    grade: achieved
    working:
      - math: y = y_1 + y_2 = 3.0 + 4.0 = 7.0\ \text{cm}
  - ask: Waves entering a harbour slow down as the seabed shallows near the entrance. Out at sea they arrive at a rate of $9$ waves every $10\ \text{s}$, with a wavelength of $5.0\ \text{m}$. Near the harbour mouth the wavelength shortens to $3.0\ \text{m}$. Calculate the speed of the waves at the harbour mouth.
    grade: merit
    from: "2024"
    working:
      - math: f = \dfrac{N}{t} = \dfrac{9}{10} = 0.90\ \text{Hz}
        note: How often the swell arrives sets the frequency out at sea. The frequency stays the same as the waves cross into the harbour.
      - math: v = f\lambda = 0.90 \times 3.0 = 2.7\ \text{m s}^{-1}
  - ask: A pulse of height $6.0\ \text{cm}$ and a pulse of height $-2.0\ \text{cm}$ travel toward each other along a rope and completely overlap. Calculate the rope's displacement at that instant, and state whether the superposition is constructive or destructive.
    grade: merit
    working:
      - math: y = y_1 + y_2 = 6.0 + (-2.0) = 4.0\ \text{cm}
        note: Displacements add algebraically. The inverted pulse's height is negative.
      - note: Destructive. The combined height is smaller than the taller pulse alone. The trough has partly cancelled the crest.
  - ask: Explain why a pulse reflecting off a rope's fixed end returns inverted, while a pulse reflecting off a free end returns upright.
    grade: merit
    working:
      - note: At a fixed end, the rope cannot move, so the reflected pulse is forced onto the opposite side of the rope. It is inverted.
      - note: At a free end, nothing holds the rope at zero displacement, so the reflected pulse returns on the side it arrived on. It is upright.
  - ask: A pulse travels along a rope from a less dense section into a more dense section. Part of the pulse reflects at the join, and part transmits into the denser rope. Describe the phase of the reflected pulse and the phase of the transmitted pulse, and compare the speed of the reflected pulse with the speed of the transmitted pulse.
    grade: excellence
    from: "2024"
    working:
      - note: The reflected pulse returns inverted. The denser rope beyond the join behaves like a fixed end for the part of the pulse that reflects.
      - note: The transmitted pulse continues upright. Transmission never reverses phase. Only reflection off a denser boundary does.
      - note: The reflected pulse is faster. It stays in the original, less dense rope, which carries it faster. The transmitted pulse has crossed into the denser rope, which carries it more slowly.
  - ask: A pulse travels along a rope toward a fixed end. A second, identical pulse, upright and on the same side of the rope, follows some distance behind it. Describe what happens to the rope's displacement at the moment the leading pulse's reflection meets the second pulse.
    grade: excellence
    working:
      - note: The leading pulse reflects off the fixed end inverted. The end forces it onto the opposite side of the rope.
      - note: The inverted reflection and the upright second pulse now travel toward each other on opposite sides of the rope.
      - note: Where they overlap, the two equal and opposite displacements add to zero. This is destructive superposition. The rope momentarily flattens, and each pulse continues afterward unchanged.
  - ask: Water waves move from deep water into shallow water, where they travel more slowly. Describe and explain what happens to the velocity, frequency, wavelength and amplitude of the waves, linking each change to its cause.
    grade: excellence
    from: "2024"
    working:
      - note: The velocity decreases. Shallow water carries the wave more slowly than deep water, and that change of speed is refraction.
      - note: The frequency does not change. The source sets how often the water rises and falls, and the depth of water the wave moves through cannot alter that rate.
      - math: v = f\lambda
        note: With $f$ fixed and $v$ smaller, the wavelength must shorten to match. The crests bunch closer together in the shallows.
      - note: The amplitude increases. The wave carries the same energy but travels more slowly, so the water piles higher as the wave enters the shallows.
```

---

## Summary

A wave that meets a boundary reflects, refracts, or does both. Reflection keeps the angle from the normal equal on the way in and the way out. It inverts a pulse that reflects off a fixed end or a denser medium, and leaves a pulse upright off a free end or a less dense medium. Refraction changes a wave's speed at the boundary. The source fixes the frequency, so the wavelength must change to match, by $v = f\lambda$. Snell's law, in Module B, turns that change of speed into an exact angle.

Superposition governs what happens where two waves share the same medium at once. Their displacements add algebraically, $y = y_1 + y_2$. Once they separate, each is as it was before, whether the meeting built a bigger crest or cancelled the rope flat.

A slit or an obstacle is a boundary of another shape. Two sources in the same water apply superposition across the whole surface, not at a single meeting point. The next lesson begins there.
