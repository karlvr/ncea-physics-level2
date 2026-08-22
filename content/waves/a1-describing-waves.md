# A1—Describing waves

---

A wave is a travelling disturbance that carries energy from one place to another without carrying the matter it travels through. A stone dropped into a pond sends ripples outward, but a leaf floating nearby only bobs up and down as they pass — it does not drift towards the point where the stone landed. The water stays where it is; only the disturbance, and the energy it carries, moves outward.

Three relationships describe every wave in the standard, and all three are on the resource sheet: $f = \dfrac{1}{T}$, $v = f\lambda$, and $v = \dfrac{d}{t}$. None is difficult to substitute into. The work is naming the quantities a situation has actually given, and choosing the relationship that connects them.

---

## What a wave is

Shake one end of a rope and a hump runs along its length. Watch any one point on the rope as the hump passes: it rises, then falls back to where it started. The rope does not travel down its own length — the disturbance does, and once it has passed, every point on the rope is exactly where it began.

The same separation holds for sound. A speaker cone pushes the air in front of it, which pushes the air in front of that, and so on across the room — each parcel of air moves a short distance and returns, handing the disturbance to its neighbour rather than carrying it there itself. What arrives at a listener's ear is the disturbance and the energy it carries, not the air that left the speaker.

```practice
caption: what a wave carries
questions:
  - ask: State what a wave carries as it travels, and what does not travel with it.
    grade: achieved
    working:
      - note: A wave carries energy from one place to another.
      - note: The matter it travels through does not travel with it — each part of the medium returns to where it started.
  - ask: A cork floats on a pond. As a wave passes underneath, the cork bobs up and down and ends up in the same place it started. Explain what this shows about how the wave has moved.
    grade: achieved
    working:
      - note: A wave transfers energy through a medium without transferring the medium itself — the principle the situation is testing.
      - note: The cork returns to its starting position once the wave has passed, so the water beneath it has not travelled outward with the wave.
      - note: Only the disturbance, and the energy carried by it, has moved across the pond.
```

---

## Transverse and longitudinal waves

A wave is classified by the direction the medium moves compared with the direction the wave travels.

In a **transverse wave**, the medium moves perpendicular to the direction of travel. A point on a shaken rope moves up and down while the disturbance runs along the rope's length; a point on a water surface moves mostly up and down while the ripple spreads sideways across the surface.

In a **longitudinal wave**, the medium moves parallel to the direction of travel, back and forth along the same line the wave moves along. Sound is the standard example: air pressure alternates between **compressions**, where the air is pushed closer together, and **rarefactions**, where it is spread further apart, and this pattern of squeezing and stretching travels outward along the same direction the sound moves.

```practice
caption: transverse or longitudinal
questions:
  - ask: Sound travels through air as a series of compressions and rarefactions, with the air particles moving back and forth along the same line the sound travels. State whether sound is a transverse or a longitudinal wave, and explain how you know.
    grade: achieved
    working:
      - note: "In a longitudinal wave the particles move parallel to the direction the wave travels — the principle that distinguishes the two families."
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

Four quantities describe a wave's size and rate, whatever it is made of. The **amplitude** is the greatest displacement of the medium from its rest position. The **wavelength** $\lambda$ is the distance between two points doing the same thing at the same time — crest to crest, or one full repeat of the wave's shape. The **period** $T$ is the time for one full repeat to pass a fixed point, and the **frequency** $f$ is the number of full repeats passing that point each second, in hertz.

Frequency and period describe the same repetition, counted two ways, so one is the reciprocal of the other:

```figure
caption: Frequency from period
steps:
  - math: f = \dfrac{1}{T}
    note: A high frequency means a short period, and a short period means a high frequency.
```

A snapshot of a wave, plotted against position, shows the wavelength. Watching one point in the medium over time instead, the same shape shows the period — the two graphs look alike, but the horizontal axis measures a different thing.

```figure
caption: The same wave, read against position and against time
steps:
  - graph:
      domain: [0, 4]
      curves:
        - poly: [1, -6, 8, 0]
      segments:
        - from: [1, 0]
          to: [1, 3]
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
    note: A snapshot at one instant. The amplitude reaches from the rest position to the greatest displacement; the wavelength reaches across one full repeat of the shape.
  - graph:
      domain: [0, 4]
      curves:
        - poly: [1, -6, 8, 0]
      segments:
        - from: [1, 0]
          to: [1, 3]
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
    note: The same point in the medium, watched over time instead of a snapshot across space. The amplitude is unchanged, but the span of one full repeat is now the period.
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
      - math: f = \dfrac{12}{30}
        note: Frequency is a count of repeats divided by the time they took, whether or not the wave supplies a ready-made period.
      - math: f = 0.40\ \text{Hz}
      - math: T = \dfrac{1}{f} = \dfrac{1}{0.40}
      - math: T = 2.5\ \text{s}
```

---

## Wave speed

A wave's speed connects the two relationships already in hand. Since one wavelength passes in one period, and frequency counts how many periods happen each second:

```figure
caption: Wave speed from frequency and wavelength
steps:
  - math: v = f\lambda
    note: Distance per wave, times waves per second.
```

Where a wave's frequency is not given directly, it can be counted: the number of complete waves passing a point in a measured time gives the frequency directly, without needing the period first.

A wave's speed can also be found the same way any moving thing's speed is found, from a distance covered and the time it took:

```figure
caption: Wave speed from distance and time
steps:
  - math: v = \dfrac{d}{t}
    note: Used where a wave's distance and time are known but its frequency and wavelength are not — a pulse timed between two points, for instance.
```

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
      - math: f = \dfrac{8}{4.0}
        note: The frequency comes from the count, not from a period given in the question.
      - math: f = 2.0\ \text{Hz}
      - math: v = f\lambda = 2.0 \times 0.12
      - math: v = 0.24\ \text{m s}^{-1}
```

---

## Wavefronts and rays

A wave is drawn in one of two ways. A **wavefront** is a line joining points of a wave that are doing the same thing at the same time — every point currently at a crest, for instance — so successive wavefronts are one wavelength apart. A **ray** is a line showing the direction a wave travels, drawn perpendicular to the wavefronts it crosses.

Close to a point source, wavefronts curve into circles or spheres; far enough from the source, the curve flattens and the wavefronts are close enough to straight lines to draw that way.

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

```practice
caption: wavefronts and rays
questions:
  - ask: State how a ray is drawn in relation to the wavefronts it belongs to, and what it shows.
    grade: achieved
    working:
      - math: \textsf{A ray is drawn perpendicular to the wavefronts it crosses.}
      - math: \textsf{It shows the direction the wave travels.}
  - ask: A diagram shows wavefronts of a water wave drawn $0.40\ \text{m}$ apart. State the wavelength of the wave.
    grade: achieved
    working:
      - math: \lambda = 0.40\ \text{m}
        note: Consecutive wavefronts are one wavelength apart by definition.
```

---

## Electromagnetic and mechanical waves

Every wave met so far has needed something to disturb — a rope, water, air. These are **mechanical waves**: oscillations of the particles of a physical medium, transverse or longitudinal depending on how the medium is disturbed. Without a medium there is nothing to oscillate, so a mechanical wave cannot cross a vacuum.

**Electromagnetic waves** — light, radio waves, microwaves, X-rays, and the rest of that family — are oscillations of electric and magnetic fields rather than of any matter, so they need no medium at all. They cross empty space as readily as air or glass, always as transverse waves, and every one of them travels through a vacuum at the same speed, $3.00 \times 10^8\ \text{m s}^{-1}$ — the constant on the resource sheet. A mechanical wave's speed instead depends on the medium carrying it, and changes accordingly from one medium to another.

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
    note: The distinction settles two questions at once — whether the wave needs a medium at all, and what its speed depends on.
```

```practice
caption: electromagnetic and mechanical waves
questions:
  - ask: State one way in which an electromagnetic wave differs from a mechanical wave.
    grade: achieved
    working:
      - math: \textsf{A mechanical wave needs a medium to travel through; an electromagnetic wave does not.}
  - ask: Explain why an astronaut outside a spacecraft cannot hear another astronaut shout, even close by, but can still see them and receive their radio call.
    grade: merit
    working:
      - math: \textsf{Sound is a mechanical wave and needs a medium to travel through.}
        note: The principle.
      - math: \textsf{Space is a vacuum, with no particles for a sound wave to disturb.}
        note: Applied to the situation.
      - math: \textsf{Light and radio are electromagnetic waves, needing no medium, so they cross the vacuum unaffected.}
      - math: \therefore\;\textsf{the shout is not heard, but the astronaut is still seen and heard by radio.}
  - ask: A weather satellite transmits data to a ground station as a radio wave of wavelength $0.030\ \text{m}$. Calculate how many complete waves reach the ground station in $3.0$ minutes.
    grade: excellence
    from: "2025"
    working:
      - math: f = \dfrac{v}{\lambda} = \dfrac{3.00 \times 10^8}{0.030}
        note: A radio wave is electromagnetic, so its speed is the constant on the resource sheet.
      - math: f = 1.0 \times 10^{10}\ \text{Hz}
      - math: t = 3.0 \times 60 = 180\ \text{s}
      - math: N = ft = 1.0 \times 10^{10} \times 180
      - math: N = 1.8 \times 10^{12}\ \textsf{complete waves}
```

---

## Practice

```practice
questions:
  - ask: A guitar string vibrates side to side as it is plucked, perpendicular to its own length. State whether the wave produced on the string is transverse or longitudinal.
    grade: achieved
    working:
      - math: \therefore\;\textsf{the wave on the string is transverse.}
        note: The string moves perpendicular to the direction the wave travels along it.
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
      - math: \textsf{The ray stays perpendicular to every wavefront it crosses.}
  - ask: A jet boat's wake produces ripples that pass a marker buoy $18$ times in $6.0\ \text{s}$. The ripples are $0.60\ \text{m}$ apart. Calculate the speed of the ripples.
    grade: merit
    working:
      - math: f = \dfrac{18}{6.0}
        note: The count and the time give the frequency directly.
      - math: f = 3.0\ \text{Hz}
      - math: v = f\lambda = 3.0 \times 0.60
      - math: v = 1.8\ \text{m s}^{-1}
  - ask: A wave has a period of $0.25\ \text{s}$ and travels at $12\ \text{m s}^{-1}$. Calculate its wavelength.
    grade: merit
    working:
      - math: f = \dfrac{1}{T} = \dfrac{1}{0.25}
        note: Neither relationship connects period to wavelength directly, so frequency has to be found first.
      - math: f = 4.0\ \text{Hz}
      - math: \lambda = \dfrac{v}{f} = \dfrac{12}{4.0}
      - math: \lambda = 3.0\ \text{m}
  - ask: State two ways in which electromagnetic waves differ from mechanical waves.
    grade: merit
    working:
      - math: \textsf{An electromagnetic wave needs no medium; a mechanical wave does.}
      - math: \textsf{Every electromagnetic wave travels at the same speed in a vacuum; a mechanical wave's speed depends on the medium it moves through.}
  - ask: A flash of lightning is seen at the instant it happens, but the thunder that goes with it is heard $4.5\ \text{s}$ later. Explain why there is a delay, then calculate the distance to the lightning strike, using $3.4 \times 10^{2}\ \text{m s}^{-1}$ for the speed of sound in air.
    grade: excellence
    working:
      - math: \textsf{Light is an electromagnetic wave, travelling so much faster than sound that it reaches an observer effectively at the instant the lightning happens.}
        note: The principle behind the delay.
      - math: \textsf{Sound is a mechanical wave, travelling through the air at only hundreds of metres per second.}
        note: Applied to the situation.
      - math: \therefore\;\textsf{the thunder arrives noticeably later, and the delay is the time sound takes to cover the distance the light crossed at once.}
      - math: d = vt = 3.4 \times 10^{2} \times 4.5
      - math: d = 1.5 \times 10^{3}\ \text{m}
```

---

## Summary

A wave is a travelling disturbance, carrying energy without carrying matter — transverse where the medium moves perpendicular to the direction of travel, longitudinal where it moves along the same line. Amplitude, wavelength, frequency and period describe its size and its rate, connected by $f = \dfrac{1}{T}$; its speed follows from $v = f\lambda$ or, where distance and time are known instead, $v = \dfrac{d}{t}$. Wavefronts and rays are the two drawings that carry this into a diagram, and the module ahead uses both.

Electromagnetic waves need no medium and travel through a vacuum at one fixed speed; mechanical waves need a medium, and their speed depends on it. That distinction is what makes a boundary interesting: a mechanical wave crossing from one medium to another meets a change in the very thing that set its speed. The next lesson, reflection, refraction and superposition, asks what happens there — and to a wave that reflects, or overlaps another wave, rather than travelling on alone.
