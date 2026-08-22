# A2—Reflection, refraction and superposition

---

A1 described a wave moving freely: amplitude, wavelength, frequency and period, related by $v = f\lambda$ and $f = \dfrac{1}{T}$, and drawn either as wavefronts or as rays perpendicular to them. Nothing in that description says what happens once the wave runs out of open space to move through — meets a wall, crosses into a different medium, or meets another wave coming the other way. Those three encounters are this lesson: reflection sends a wave back the way it came, refraction lets it continue with a new speed, and superposition is what a wave's displacement does, briefly, wherever it shares a place with another wave.

The ray picture from A1 carries the reflection and refraction sections. Pulses — single, non-repeating disturbances, drawn as a triangle rather than the repeating shape of a continuous wave — carry the rest, because a pulse shows a phase change that a continuous wave hides.

---

## Reflection at a boundary

Reflection is what happens when a wave meets a boundary that sends it back into the medium it came from — a wall, a cliff face, a mirror. The wave leaves at the same angle it arrived, measured each time from the **normal**: the line drawn perpendicular to the boundary at the point where the wave strikes it, never from the boundary's own surface. The rule holds for any wave — water, sound, light — because it comes from the geometry of a wave bouncing off something rigid, not from a property specific to any one of them.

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
    note: Drawn symmetric because the two angles are always equal, whatever angle the wave arrives at — not because this particular angle is $45^\circ$.
```

The incoming ray's angle from the normal is the **angle of incidence**; the outgoing ray's is the **angle of reflection**. The law of reflection is that they are always equal.

```practice
caption: the law of reflection
questions:
  - ask: A wave in a ripple tank reflects off a straight barrier, striking it at $38^\circ$ to the normal. State the angle of reflection.
    grade: achieved
    working:
      - math: \textsf{angle of reflection} = \textsf{angle of incidence}
      - math: \textsf{angle of reflection} = 38^\circ
  - ask: A wave reflects off a straight breakwater, leaving at $28^\circ$ to the breakwater's surface. Calculate the angle of incidence, measured from the normal.
    grade: merit
    working:
      - math: 90^\circ - 28^\circ = 62^\circ
        note: The normal is perpendicular to the breakwater, so the angle from the normal is what remains of the right angle.
      - math: \textsf{angle of incidence} = \textsf{angle of reflection} = 62^\circ
```

Reflection changes a wave's direction and, for a pulse, sometimes its phase — but never its speed. The wave stays in the medium it arrived in throughout, so it leaves at the same speed it arrived.

---

## Phase change on reflection

A pulse is a single disturbance sent along a rope or a spring — one crest, with no repeat behind it — and it is drawn as a triangle: a short rise and an equal fall. What a pulse reveals about reflection is invisible in a continuous wave: whether the reflected pulse arrives the same side up as it left, or flipped.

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
    note: The rope cannot move at a fixed end, so the pulse is forced back onto the opposite side of the rope — it returns inverted, at its original speed.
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
    note: Nothing holds the end at zero displacement, so the pulse reflects upright — the same side up as it arrived.
```

```practice
caption: fixed and free ends
questions:
  - ask: A pulse on a rope reaches an end that is free to slide up and down. State whether the reflected pulse returns upright or inverted.
    grade: achieved
    working:
      - math: \textsf{upright}
  - ask: Identical pulses are sent along two separate ropes of the same length — one ending at a rigid post, the other at a free ring. Compare the phase of the reflected pulse in each case.
    grade: merit
    working:
      - math: \textsf{fixed end}
        note: The rope cannot move at a fixed end, so the reflected pulse is forced onto the opposite side — inverted.
      - math: \textsf{free end}
        note: The end is free to move, so the reflected pulse returns on the same side it arrived on — upright.
```

Whether a pulse returns inverted or upright depends only on what it reflects off, not on its own height or shape — and the same rule extends to a boundary that is not a rope's end at all, but a change from one rope to another.

---

## Refraction

A rope does not need to end to change what it does to a pulse — it can instead continue as a different rope, denser or lighter, and a water wave crosses in exactly the same way from deep water into shallow. Refraction is a wave's change of speed at such a boundary, without the wave leaving the medium altogether.

For a continuous wave the frequency cannot change at the boundary: it is fixed by whatever generates the wave — how often a dripper taps the surface, how often a source oscillates — and that rate carries into the new medium unchanged. Since $v = f\lambda$ and $f$ stays fixed, a wave slowing down must shorten its wavelength to match; a wave speeding up lengthens it.

```figure
caption: A wave crossing from deep into shallow water
steps:
  - math: f = \dfrac{4}{5.0} = 0.80\ \text{Hz}
    note: A dripper makes four ripples every $5.0\ \text{s}$ at the deep end of a tank.
  - math: v_{\text{deep}} = f\lambda = 0.80 \times 0.030 = 0.024\ \text{m s}^{-1}
    note: The wavelength in the deep water, $3.0\ \text{cm}$, is converted to $0.030\ \text{m}$ before it is used.
  - math: v_{\text{shallow}} = f\lambda = 0.80 \times 0.020 = 0.016\ \text{m s}^{-1}
    note: In the shallow end the wavelength shortens to $2.0\ \text{cm}$. The frequency is the dripper's own rate, unchanged by the depth of water it drives.
```

The wave's amplitude changes too. Slowed down but still carrying the same energy, the water piles higher, so the amplitude increases as the wave enters the shallows.

A wave meeting a boundary square-on keeps its direction, only its speed and wavelength changing on the far side. A wave meeting the boundary at an angle changes direction as well: whichever edge of its wavefront reaches the new medium first changes speed before the rest of the wavefront does, so the ray kinks at the boundary rather than continuing in a straight line. The angle of the kink follows from the same change in speed, though finding it exactly needs more than a sketch.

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
    note: Meeting the boundary at an angle rather than square-on, the ray bends toward the normal entering the slower medium — the same change of speed that shortens the wavelength also bending its path.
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
        note: The frequency is found from the deep-water values, since it is the one quantity carried across the boundary unchanged.
      - math: \lambda_{\text{shallow}} = \dfrac{v_{\text{shallow}}}{f} = \dfrac{0.24}{2.0} = 0.12\ \text{m}
  - ask: Explain why the frequency of a wave does not change when it crosses from deep water into shallow water.
    grade: merit
    working:
      - math: \textsf{frequency is set by the source}
        note: How often the water rises and falls is decided by whatever generates the wave, not by the water it later moves through.
      - math: \textsf{depth changes only the speed}
        note: Crossing into shallow water changes how quickly the water can restore itself, which changes the wave's speed.
      - math: \textsf{so wavelength changes, frequency does not}
        note: With $f$ fixed, $v = f\lambda$ forces the wavelength to change to match the new speed.
```

A single pulse has no wavelength or frequency to compare, so refraction shows there only as a change of speed. Crossing from a less dense rope into a denser one, the part of the pulse that transmits continues more slowly, exactly as the part that reflects returns inverted, because the denser rope behaves like a fixed end. Crossing the other way, into a less dense rope, the transmitted pulse speeds up and the reflected part returns upright, as it would off a free end.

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
    note: The reflected pulse returns inverted, at the original, faster speed. The transmitted pulse continues upright, more slowly, in the denser rope — and has covered less distance in the same time.
```

A boundary between two ropes therefore does both things a plane boundary can do to a wave: part of the pulse reflects, with a phase set by which side is denser, and part refracts, continuing at a new speed.

---

## Superposition

Reflection and refraction are both about a wave meeting a boundary. Superposition is what happens where a wave meets another wave, sharing the same rope, the same water, or the same air at the same time. Where the two overlap, the rope's displacement at each point is simply the sum of what each wave alone would put there — added algebraically, so a crest and a trough do not just meet but partly cancel.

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
    note: Each pulse continues afterward exactly as it was before meeting, as though the other pulse had not been there.
```

Two pulses on the same side of the rope add to a taller pulse while they overlap — **constructive** superposition. Two pulses on opposite sides add to something shorter than the taller pulse alone, or, if they are equal and opposite, cancel completely for an instant — **destructive** superposition.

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
      - math: 3.0 + 4.5 = 7.5\ \text{cm}
  - ask: A pulse of height $5.0\ \text{cm}$ and a pulse of height $-3.0\ \text{cm}$ travel toward each other along a rope. Calculate the rope's displacement at the instant of complete overlap, and state whether the superposition is constructive or destructive.
    grade: merit
    working:
      - math: 5.0 + (-3.0) = 2.0\ \text{cm}
        note: Displacements add algebraically, so the inverted pulse's height carries a negative sign.
      - math: \textsf{destructive}
        note: The combined height is smaller than the taller pulse alone — the trough has partly cancelled the crest.
  - ask: Two identical pulses travel toward each other along a rope and pass through each other. Explain why each pulse has the same height and shape after passing through as it did before.
    grade: merit
    working:
      - math: \textsf{displacements add while they overlap}
        note: The rope's displacement at any point is the sum of the two pulses' own displacements there.
      - math: \textsf{neither pulse's own shape is altered}
        note: The addition happens only while the pulses share the same stretch of rope; it changes what is seen there, not what either pulse is.
      - math: \textsf{so each recovers its own shape}
        note: Once the pulses no longer overlap, each is exactly as it was before they met.
```

Superposition is the one encounter in this lesson where neither wave is altered by what it meets. The meeting is temporary, and each wave leaves it unchanged — whether it built a bigger crest or briefly flattened the rope to nothing.

---

## Practice

```practice
questions:
  - ask: A pulse of water in a ripple tank reflects off a straight barrier, striking it at $55^\circ$ to the normal. State the angle of reflection.
    grade: achieved
    working:
      - math: \textsf{angle of reflection} = \textsf{angle of incidence}
      - math: \textsf{angle of reflection} = 55^\circ
  - ask: A pulse on a rope reflects off an end that is tied to a rigid post. State whether the reflected pulse is upright or inverted compared with the incident pulse.
    grade: achieved
    working:
      - math: \textsf{inverted}
        note: A fixed end cannot move, so the reflected pulse is forced onto the opposite side of the rope.
  - ask: Two pulses of height $3.0\ \text{cm}$ and $4.0\ \text{cm}$ travel toward each other along the same side of a rope. Calculate the rope's displacement at the instant they completely overlap.
    grade: achieved
    working:
      - math: 3.0 + 4.0 = 7.0\ \text{cm}
  - ask: Waves entering a harbour slow down as the seabed shallows near the entrance. Out at sea they arrive at a rate of $9$ waves every $10\ \text{s}$, with a wavelength of $5.0\ \text{m}$. Near the harbour mouth the wavelength shortens to $3.0\ \text{m}$. Calculate the speed of the waves at the harbour mouth.
    grade: merit
    from: "2024"
    working:
      - math: f = \dfrac{9}{10} = 0.90\ \text{Hz}
        note: The frequency is set out at sea, by how often the swell arrives, and stays the same as the waves cross into the harbour.
      - math: v = f\lambda = 0.90 \times 3.0 = 2.7\ \text{m s}^{-1}
  - ask: A pulse of height $6.0\ \text{cm}$ and a pulse of height $-2.0\ \text{cm}$ travel toward each other along a rope and completely overlap. Calculate the rope's displacement at that instant, and state whether the superposition is constructive or destructive.
    grade: merit
    working:
      - math: 6.0 + (-2.0) = 4.0\ \text{cm}
        note: Displacements add algebraically — the inverted pulse's height is negative.
      - math: \textsf{destructive}
        note: The combined height is smaller than the taller pulse alone, so the trough has partly cancelled the crest.
  - ask: Explain why a pulse reflecting off a rope's fixed end returns inverted, while a pulse reflecting off a free end returns upright.
    grade: merit
    working:
      - math: \textsf{fixed end}
        note: The rope cannot move at a fixed end, so the reflected pulse is forced back on the opposite side of the rope — inverted.
      - math: \textsf{free end}
        note: The end is free to swing, so the reflected pulse returns on the same side it arrived on — upright.
  - ask: A pulse travels along a rope from a less dense section into a more dense section. Part of the pulse reflects at the join, and part transmits into the denser rope. Describe the phase of the reflected pulse and the phase of the transmitted pulse, and compare the speed of the reflected pulse with the speed of the transmitted pulse.
    grade: excellence
    from: "2024"
    working:
      - math: \textsf{reflected pulse — inverted}
        note: The denser rope beyond the join behaves like a fixed end for the part of the pulse that reflects.
      - math: \textsf{transmitted pulse — upright}
        note: Transmission does not reverse phase — only reflection off a denser boundary does.
      - math: \textsf{reflected pulse is faster}
        note: The reflected pulse stays in the original, less dense rope, which carries it faster. The transmitted pulse has crossed into the denser rope, which carries it more slowly.
  - ask: A pulse travels along a rope toward a fixed end. A second, identical pulse — same height, same shape, upright — follows behind it on the same side of the rope, some distance back. Describe what happens to the rope's displacement at the moment the leading pulse's reflection meets the second pulse.
    grade: excellence
    working:
      - math: \textsf{leading pulse reflects inverted}
        note: A fixed end forces the reflected pulse onto the opposite side of the rope.
      - math: \textsf{the two pulses now approach on opposite sides}
        note: The inverted reflection and the still-upright second pulse travel toward each other on opposite sides of the rope.
      - math: \textsf{destructive superposition}
        note: Where they overlap, the two equal and opposite displacements add to zero — the rope momentarily flattens, and each pulse continues afterward unchanged.
```

---

## Summary

A wave meeting a boundary either reflects, refracts, or does both. Reflection keeps the angle from the normal equal on the way in and the way out, and reverses the phase of a pulse reflecting off a fixed end or a denser medium, while leaving it upright off a free end or a less dense medium. Refraction changes a wave's speed at the boundary; because the frequency is fixed by the source, the wavelength must change to match it, by $v = f\lambda$.

Superposition governs what happens where two waves share the same medium at once: their displacements add algebraically, and once they separate each is exactly as it was before, whether the meeting built a bigger crest or cancelled the rope flat.

A slit or an obstacle is a boundary of another shape, and two sources emitting into the same water multiply superposition across the whole surface rather than at a single meeting point — where the next lesson begins.
