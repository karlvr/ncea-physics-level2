# A1—Describing waves

---

A wave is a travelling disturbance that carries energy from one place to another without carrying the matter it travels through. A stone dropped into a pond sends ripples outward. A leaf floating nearby only bobs up and down as the ripples pass. It does not drift toward the point where the stone landed. The water stays where it is. Only the disturbance, and the energy it carries, moves outward.

Three relationships describe every wave in the standard, and all three are on the resource sheet: $f = \dfrac{1}{T}$, $v = f\lambda$, and $v = \dfrac{d}{t}$. None is difficult to substitute into. The work is to name the quantities the situation gives, and to choose the relationship that connects them.

---

## What a wave is

A wave is a disturbance that travels through a medium. The medium is the material the wave travels through: a rope, water, or air. The wave carries energy from one place to another. It does not carry the medium with it.

Shake one end of a rope and a hump runs along the rope. Watch one point on the rope as the hump passes. The point rises, then falls back to where it started. The rope does not travel along its own length. Only the disturbance travels. Once the disturbance has passed, every point on the rope is where it began.

Sound works in the same way. A speaker cone pushes the air in front of it. That air pushes the air in front of it, and so on across the room. Each small parcel of air moves a short distance and returns. It passes the disturbance to its neighbour instead of travelling across the room. The disturbance and the energy it carries reach the listener's ear. The air that left the speaker does not.

So a wave transfers energy from one place to another, and the medium stays where it is.

```practice
caption: what a wave carries
questions:
  - ask: State what a wave carries as it travels, and what does not travel with it.
    grade: achieved
    working:
      - note: A wave carries energy from one place to another.
      - note: The matter it travels through does not travel with it. Each part of the medium returns to where it started.
  - ask: A cork floats on a pond. As a wave passes underneath, the cork bobs up and down and ends up in the same place it started. Explain what this shows about how the wave has moved.
    grade: achieved
    working:
      - note: A wave transfers energy through a medium without transferring the medium itself.
      - note: The cork returns to its starting position once the wave has passed, so the water beneath it has not travelled outward with the wave.
      - note: Only the disturbance, and the energy carried by it, has moved across the pond.
```

---

## Transverse and longitudinal waves

Waves are sorted into two types by the direction the medium moves, compared with the direction the wave travels.

In a **transverse wave**, the medium moves perpendicular to the direction of travel. Perpendicular means at right angles. A point on a shaken rope moves up and down while the disturbance runs along the rope. A point on a water surface moves mostly up and down while the ripple spreads sideways across the surface.

In a **longitudinal wave**, the medium moves parallel to the direction of travel. It moves back and forth along the same line the wave moves along. Sound is the usual example. Along the path of a sound wave, the air forms **compressions**, where the air particles are pushed closer together, and **rarefactions**, where the air particles are spread further apart. The compressions and rarefactions travel outward in the direction the sound moves.

A question that asks which type a wave is has one test. Compare the direction the medium moves with the direction the wave travels. Across the direction of travel is transverse. Along the direction of travel is longitudinal.

```practice
caption: transverse or longitudinal
questions:
  - ask: Sound travels through air as a series of compressions and rarefactions, with the air particles moving back and forth along the same line the sound travels. State whether sound is a transverse or a longitudinal wave, and explain how you know.
    grade: achieved
    working:
      - note: "In a longitudinal wave the particles move parallel to the direction the wave travels."
      - note: The air here moves back and forth along the same line the sound travels, not across it, so sound is a longitudinal wave.
  - ask: Light travels as an electromagnetic wave, with its electric and magnetic fields oscillating perpendicular to the direction it travels. State whether light is a transverse or a longitudinal wave, and explain how you know.
    grade: achieved
    working:
      - note: "In a transverse wave the oscillation is perpendicular to the direction the wave travels."
      - note: Light's fields oscillate across the direction of travel, not along it, so light is a transverse wave.
  - ask: A duck floats on a pond. As a ripple spreads outward from where a stone landed, the duck bobs up and down but does not drift towards the ripple's source. State whether the ripple is a transverse or a longitudinal wave, and explain how you know from the duck's motion.
    grade: achieved
    working:
      - note: The duck's motion is perpendicular to the direction the ripple spreads outward, so the ripple is a transverse wave.
```

---

## Amplitude, wavelength, frequency and period

Four quantities describe the size and the rate of any wave. The **amplitude** is the greatest displacement of the medium from its rest position. The rest position is where the medium sits when no wave passes. The amplitude is measured from the rest position to a crest, not from a trough to a crest. One cycle of a wave is one full repeat of its shape: one crest and one trough. The **wavelength** $\lambda$ is the distance between two neighbouring points at the same stage of the cycle, for example crest to crest. One wavelength is the length of one cycle. The **period** $T$ is the time for one cycle to pass a fixed point. The **frequency** $f$ is the number of cycles that pass that point each second. Its unit is the hertz, $\text{Hz}$. One hertz is one cycle each second.

Frequency and period measure the same repetition in two ways. The period is the time one cycle takes. The frequency is the number of cycles in one second. Each is the reciprocal of the other:

```figure
caption: Frequency from period
steps:
  - math: f = \dfrac{1}{T}
    note: The two describe the same repetition. The more cycles each second, the less time each cycle takes.
```

A snapshot of the whole wave at one instant, plotted against position, shows the wavelength. A plot of one point in the medium against time shows the same shape. On this graph one repeat is the period. The two graphs look alike, but the horizontal axis measures a different quantity. On the first graph it is distance. On the second graph it is time. A repeat on a position axis is the wavelength. A repeat on a time axis is the period.

```figure
caption: The same wave, read against position and against time
steps:
  - graph:
      domain: [0, 4]
      curves:
        - poly: [1, -6, 8, 0]
      segments:
        - from: [0.85, 0]
          to: [0.85, 3.08]
          dashed: true
          color: a
          label: amplitude
        - from: [0, -4.5]
          to: [4, -4.5]
          dashed: true
          color: b
          label: wavelength
      xlabel: position (m)
      ylabel: displacement (m)
    note: A snapshot at one instant. The amplitude reaches from the rest position to the greatest displacement. The wavelength reaches across one full repeat of the shape.
  - graph:
      domain: [0, 4]
      curves:
        - poly: [1, -6, 8, 0]
      segments:
        - from: [0.85, 0]
          to: [0.85, 3.08]
          dashed: true
          color: a
          label: amplitude
        - from: [0, -4.5]
          to: [4, -4.5]
          dashed: true
          color: b
          label: period
      xlabel: time (s)
      ylabel: displacement (m)
    note: One point in the medium, plotted over time. The amplitude is unchanged, but one full repeat is now the period.
```

```practice
caption: frequency and period
questions:
  - ask: New Zealand's mains electricity alternates with a period of $0.020\ \text{s}$. Calculate its frequency.
    grade: achieved
    working:
      - math: f = \dfrac{1}{T} = \dfrac{1}{0.020}
      - math: f = 50\ \text{Hz}
  - ask: A wave has a frequency of $500\ \text{Hz}$. Calculate its period.
    grade: achieved
    working:
      - math: T = \dfrac{1}{f} = \dfrac{1}{500}
      - math: T = 2.0 \times 10^{-3}\ \text{s}
  - ask: A buoy bobs up and down $12$ times in $30\ \text{s}$ as harbour waves pass it. Calculate the frequency and the period of the waves.
    grade: merit
    working:
      - math: f = \dfrac{N}{t} = \dfrac{12}{30}
        note: Frequency is a count of repeats divided by the time they took, whether or not the question gives a period.
      - math: f = 0.40\ \text{Hz}
      - math: T = \dfrac{1}{f} = \dfrac{1}{0.40}
      - math: T = 2.5\ \text{s}
```

---

## Wave speed

Wave speed $v$ is the distance the wave travels each second. In one period the wave moves forward one wavelength. So its speed is the wavelength divided by the period, $\dfrac{\lambda}{T}$. Since $\dfrac{1}{T} = f$, the speed is the frequency multiplied by the wavelength:

```figure
caption: Wave speed from frequency and wavelength
steps:
  - math: v = f\lambda
    note: The wavelength is the distance each wave covers. The frequency is the number of waves each second. Their product is the distance covered each second.
```

A question may not give the frequency. It may give a count instead. If $N$ complete waves pass a point in a time $t$, the frequency is $f = \dfrac{N}{t}$. This is the definition of frequency, the number of waves each second. The period is not needed.

A wave's speed can also be found as any speed is found, from the distance travelled and the time taken:

```figure
caption: Wave speed from distance and time
steps:
  - math: v = \dfrac{d}{t}
    note: Use this where a wave's distance and time are known but its frequency and wavelength are not, as for a pulse timed between two points.
```

A question that gives a frequency and a wavelength uses $v = f\lambda$. A question that gives a distance and a time uses $v = \dfrac{d}{t}$. A question that gives a count and a time gives the frequency first, $f = \dfrac{N}{t}$, and then the speed.

```practice
caption: wave speed
questions:
  - ask: A ripple tank generator produces ripples at $20\ \text{Hz}$ with a wavelength of $0.15\ \text{m}$. Calculate the speed of the ripples.
    grade: achieved
    working:
      - math: v = f\lambda = 20 \times 0.15
      - math: v = 3.0\ \text{m s}^{-1}
  - ask: A pulse sent along a rope travels $2.4\ \text{m}$ in $0.60\ \text{s}$. Calculate its speed.
    grade: achieved
    working:
      - math: v = \dfrac{d}{t} = \dfrac{2.4}{0.60}
      - math: v = 4.0\ \text{m s}^{-1}
  - ask: A dipper in a ripple tank produces $8$ pulses in $4.0\ \text{s}$. The wavelength of the ripples is $0.12\ \text{m}$. Calculate the speed of the ripples.
    grade: merit
    from: "2024"
    working:
      - math: f = \dfrac{N}{t} = \dfrac{8}{4.0}
        note: The frequency comes from the count, not from a period given in the question.
      - math: f = 2.0\ \text{Hz}
      - math: v = f\lambda = 2.0 \times 0.12
      - math: v = 0.24\ \text{m s}^{-1}
```

---

## Wavefronts and rays

A wave is drawn in one of two ways. A **wavefront** is a line that joins the points of a wave that are at the same stage of the cycle, for example every point along one crest. Neighbouring wavefronts are one wavelength apart. A **ray** is a line that shows the direction the wave travels. It is drawn perpendicular to the wavefronts it crosses.

Close to a point source, the wavefronts are circles, or spheres in three dimensions. Far from the source, each wavefront is so large that a small part of it is almost straight. There the wavefronts are drawn as straight, parallel lines.

```figure
caption: Wavefronts and rays
steps:
  - graph:
      domain: [0, 5]
      segments:
        - from: [1, 0]
          to: [1, 3]
          label: wavefront
        - from: [2.5, 0]
          to: [2.5, 3]
        - from: [4, 0]
          to: [4, 3]
        - from: [0, 1.5]
          to: [5, 1.5]
          arrow: true
          color: a
          label: ray
    note: Three wavefronts of a wave travelling to the right, one wavelength apart. The ray is perpendicular to every wavefront it crosses, and points the way the wave travels.
```

Both drawings show the same wave. A wavefront diagram shows the wavelength, as the spacing between wavefronts. A ray diagram shows the direction of travel.

```practice
caption: wavefronts and rays
questions:
  - ask: State how a ray is drawn in relation to the wavefronts it belongs to, and what it shows.
    grade: achieved
    working:
      - note: A ray is drawn perpendicular to the wavefronts it crosses.
      - note: It shows the direction the wave travels.
  - ask: A diagram shows wavefronts of a water wave drawn $0.40\ \text{m}$ apart. State the wavelength of the wave.
    grade: achieved
    working:
      - math: \lambda = 0.40\ \text{m}
        note: Consecutive wavefronts are one wavelength apart by definition.
```

---

## Electromagnetic and mechanical waves

Every wave so far has needed a medium: a rope, water, or air. These are **mechanical waves**. A mechanical wave is an oscillation of the particles of a physical medium. The particles move back and forth, or up and down, about their rest positions. A mechanical wave can be transverse or longitudinal, depending on the direction the particles move. A vacuum is empty space, with no particles in it. Without a medium there are no particles to oscillate, so a mechanical wave cannot cross a vacuum.

**Electromagnetic waves** are light, radio waves, microwaves, X-rays, and the rest of that family. An electromagnetic wave is an oscillation of electric and magnetic fields, not of matter. The fields oscillate perpendicular to the direction of travel, so every electromagnetic wave is transverse. The fields need no medium. So an electromagnetic wave crosses empty space as easily as it crosses air or glass. Every electromagnetic wave travels through a vacuum at the same speed, $3.00 \times 10^8\ \text{m s}^{-1}$. This constant is on the resource sheet. A mechanical wave has no fixed speed. Its speed depends on the medium, and changes from one medium to another.

```figure
caption: Two families of wave
steps:
  - math: |
      \begin{array}{c|cc}
       & \textsf{mechanical} & \textsf{electromagnetic} \\[2pt]
      \hline \\[-6pt]
      \textsf{needs a medium} & \textsf{yes} & \textsf{no} \\[2pt]
      \textsf{what oscillates} & \textsf{particles of the medium} & \textsf{electric and magnetic fields} \\[2pt]
      \textsf{speed} & \textsf{set by the medium} & 3.00\!\times\!10^{8}\ \text{m s}^{-1}\ \textsf{in a vacuum}
      \end{array}
    note: 'The distinction answers two questions: whether the wave needs a medium, and what its speed depends on.'
```

A question that names a wave as electromagnetic gives its speed in a vacuum without saying so. The speed is $3.00 \times 10^8\ \text{m s}^{-1}$, from the resource sheet.

```practice
caption: electromagnetic and mechanical waves
questions:
  - ask: State one way in which an electromagnetic wave differs from a mechanical wave.
    grade: achieved
    working:
      - note: A mechanical wave needs a medium to travel through. An electromagnetic wave does not.
  - ask: Explain why an astronaut outside a spacecraft cannot hear another astronaut shout, even close by, but can still see them and receive their radio call.
    grade: merit
    working:
      - note: Sound is a mechanical wave and needs a medium to travel through.
      - note: Space is a vacuum, with no particles for a sound wave to disturb, so the shout cannot cross it.
      - note: Light and radio are electromagnetic waves and need no medium, so they cross the vacuum unaffected.
      - note: The shout is not heard, but the astronaut is still seen and heard by radio.
  - ask: A weather satellite transmits data to a ground station as a radio wave of wavelength $0.030\ \text{m}$. Calculate how many complete waves reach the ground station in $3.0$ minutes.
    grade: merit
    from: "2025"
    working:
      - math: \lambda = 0.030\ \text{m} \qquad v = 3.00 \times 10^8\ \text{m s}^{-1} \qquad t = 3.0\ \text{min} = 180\ \text{s}
        note: A radio wave is electromagnetic, so its speed is the constant on the resource sheet. The time is given in minutes, and frequency counts waves each second.
      - math: f = \dfrac{v}{\lambda} = \dfrac{3.00 \times 10^8}{0.030}
      - math: f = 1.0 \times 10^{10}\ \text{Hz}
      - math: N = ft = 1.0 \times 10^{10} \times 180
      - math: N = 1.8 \times 10^{12}
```

---

## Practice

```practice
questions:
  - ask: A guitar string vibrates side to side as it is plucked, perpendicular to its own length. State whether the wave produced on the string is transverse or longitudinal.
    grade: achieved
    working:
      - note: The string moves perpendicular to the direction the wave travels along its length, so the wave is transverse.
  - ask: State what the amplitude of a wave measures, and what its wavelength measures.
    grade: achieved
    working:
      - note: The amplitude is the greatest displacement of the medium from its rest position.
      - note: The wavelength is the distance between two neighbouring points at the same stage of the cycle, such as crest to crest. It is the length of one full repeat of the wave's shape.
  - ask: A Wi-Fi signal is an electromagnetic wave. State whether it is transverse or longitudinal, and state what oscillates as it travels.
    grade: achieved
    from: "2025"
    working:
      - note: Transverse. Every electromagnetic wave is transverse.
      - note: Electric and magnetic fields oscillate, perpendicular to the direction the wave travels. No particles of a medium move.
  - ask: A wave has a period of $0.050\ \text{s}$. Calculate its frequency.
    grade: achieved
    working:
      - math: f = \dfrac{1}{T} = \dfrac{1}{0.050}
      - math: f = 20\ \text{Hz}
  - ask: A water wave has a frequency of $2.0\ \text{Hz}$ and a wavelength of $0.40\ \text{m}$. Calculate its speed.
    grade: achieved
    working:
      - math: v = f\lambda = 2.0 \times 0.40
      - math: v = 0.80\ \text{m s}^{-1}
  - ask: A diagram shows three wavefronts crossed by a single ray. State what stays constant about the ray as it crosses each wavefront.
    grade: achieved
    working:
      - note: The ray stays perpendicular to every wavefront it crosses.
  - ask: A jet boat's wake produces ripples that pass a marker buoy $18$ times in $6.0\ \text{s}$. The ripples are $0.60\ \text{m}$ apart. Calculate the speed of the ripples.
    grade: merit
    working:
      - math: f = \dfrac{N}{t} = \dfrac{18}{6.0}
        note: The count and the time give the frequency directly.
      - math: f = 3.0\ \text{Hz}
      - math: v = f\lambda = 3.0 \times 0.60
      - math: v = 1.8\ \text{m s}^{-1}
  - ask: A wave has a period of $0.25\ \text{s}$ and travels at $12\ \text{m s}^{-1}$. Calculate its wavelength.
    grade: merit
    working:
      - math: f = \dfrac{1}{T} = \dfrac{1}{0.25}
        note: No relationship connects period to wavelength directly, so find the frequency first.
      - math: f = 4.0\ \text{Hz}
      - math: \lambda = \dfrac{v}{f} = \dfrac{12}{4.0}
      - math: \lambda = 3.0\ \text{m}
  - ask: State two ways in which electromagnetic waves differ from mechanical waves.
    grade: merit
    working:
      - note: An electromagnetic wave needs no medium. A mechanical wave does.
      - note: Every electromagnetic wave travels at the same speed in a vacuum. A mechanical wave's speed depends on the medium it moves through.
  - ask: A flash of lightning is seen at the instant it happens, but the thunder that goes with it is heard $4.5\ \text{s}$ later. Explain why there is a delay, then calculate the distance to the lightning strike, using $3.4 \times 10^{2}\ \text{m s}^{-1}$ for the speed of sound in air.
    grade: excellence
    working:
      - note: Light is an electromagnetic wave. It travels so much faster than sound that it reaches an observer effectively at the instant the lightning happens.
      - note: Sound is a mechanical wave, and travels through the air at only hundreds of metres per second.
      - note: The thunder arrives later. The delay is the time sound takes to cover the distance the light crossed at once.
      - math: d = vt = 3.4 \times 10^{2} \times 4.5
      - math: d = 1.5 \times 10^{3}\ \text{m}
```

---

## Summary

A wave is a travelling disturbance that carries energy without carrying matter. It is transverse where the medium moves perpendicular to the direction of travel, and longitudinal where the medium moves along the same line. Amplitude, wavelength, frequency and period describe its size and its rate, with $f = \dfrac{1}{T}$. Its speed is $v = f\lambda$, or $v = \dfrac{d}{t}$ where a distance and a time are known instead. Wavefronts and rays are the two ways to draw a wave, and the module ahead uses both.

Electromagnetic waves need no medium and travel through a vacuum at one fixed speed. Mechanical waves need a medium, and their speed depends on it. This distinction matters at a boundary between two media. The medium sets the speed of a mechanical wave, so a wave that crosses into a new medium changes speed. The next lesson finds what happens there, and what happens to a wave that reflects, or that meets another wave.
