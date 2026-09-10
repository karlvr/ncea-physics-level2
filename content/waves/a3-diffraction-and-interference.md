# A3—Diffraction and interference

---

A2 showed two pulses meeting on a rope. While they overlap, their displacements add. Afterward each pulse continues as though the other had never been there. Two sources of the same continuous wave overlap in the same way, but continuously, at a fixed pattern of points. Each source's wave spreads out across a whole region instead of travelling along one line. Diffraction is that same spreading, forced on a wave where it passes through a gap or past an edge. It is how a gap in a barrier becomes a spreading source of its own. Where two spread-out waves overlap, some points receive two crests together and some receive a crest and a trough together. Which happens at a point depends only on how far that point is from each source.

The standard limits both ideas to their simplest case: diffraction through a single slit, and interference from exactly two sources of the same frequency. Both are treated qualitatively. The double-slit fringe-spacing equation belongs to a later level. Both ideas still use $v = f\lambda$ from A1. A gap's width means something only next to a wavelength, and so does a path difference. The expanding circles A1 drew as wavefronts are the geometry of both ideas. A diffracted wavefront is one forced to curve where it left a gap. A path difference is measured along the straight lines from two sources to the point where the wavefronts are compared.

---

## Diffraction through a gap

A wave passing through a gap, or past the edge of an obstacle, does not continue as a straight-edged beam. It spreads into the region beyond the gap that a straight line would leave in shadow. This spreading is **diffraction**. How much of it happens depends on the width of the gap compared with the wavelength $\lambda$ of the wave.

Diffraction is strongest when the gap is about the same width as $\lambda$, or narrower. The wave spreads through nearly the full half-circle beyond the gap. Where the gap is much wider than $\lambda$, the wave passes through with almost no change of direction. It spreads only a little at the two edges. The comparison is always against $\lambda$, never against a fixed width. A gap that is wide for one wave can be narrow for another, depending only on the wavelength.

A swell that enters a harbour through an entrance about as wide as its wavelength spreads into the harbour as an almost semicircular wavefront, and reaches the whole shoreline. A shorter, choppier wave that enters the same gap is barely bent, and continues mostly in the direction it entered. The same gap diffracts the two waves differently because it is compared with two different wavelengths.

A ripple tank with a barrier and a narrow gap shows the same effect. Straight wavefronts that enter the gap emerge on the far side as expanding circular arcs, centred on the gap. A wider gap, or a shorter wavelength, straightens the emerging wavefronts back toward the direction the wave was travelling.

### Diffraction around an obstacle

A gap is not the only shape that diffracts a wave. Where a wave meets a barrier of finite size, such as a building, a rock, or a person, some of the wave bends around the edges into the region a straight line from the source would leave in shadow. The 2026 specification treats this case as a slit of infinite width. The open water or air on either side of the barrier is a gap so wide that its two edges act separately. Each edge of the barrier diffracts the wave as the edge of a gap does. A wave with a wavelength about the size of the obstacle, or larger, spreads well around it and is detected in the shadow region. A wave much shorter than the obstacle continues past it in a mostly straight line, and leaves a sharper shadow.

A long-wavelength radio signal bends round a hill by diffraction, and reaches a valley the hill hides from the transmitter. A much shorter-wavelength signal aimed at the same hill is blocked, and leaves a sharper radio shadow. The same obstacle diffracts each signal by a different amount, as the same harbour entrance diffracts a long swell more strongly than a short chop.

```practice
caption: diffraction through a gap and around an obstacle
questions:
  - ask: State the condition on the width of a gap, relative to the wavelength of a wave passing through it, for diffraction to be strongest.
    grade: achieved
    working:
      - note: Diffraction is strongest when the gap is about as wide as $\lambda$, or narrower.
  - ask: Water waves of wavelength $2.0\ \text{m}$ approach a boat ramp gap $0.50\ \text{m}$ wide. State whether the waves diffract strongly or weakly through the gap, and why.
    grade: achieved
    working:
      - math: '0.50\ \text{m} \ll 2.0\ \text{m}'
        note: The gap is narrower than the wavelength.
      - note: The waves diffract strongly, and spread through nearly the full half-circle beyond the gap.
  - ask: A hall's doorway is $3.0\ \text{m}$ wide. The bass line from the sound system inside has a frequency of $100\ \text{Hz}$ and the vocals have a frequency of $1700\ \text{Hz}$. Both travel through air at $340\ \text{m s}^{-1}$. Calculate the wavelength of each, and state which is diffracted more strongly through the doorway.
    grade: merit
    working:
      - math: v = f\lambda \quad\Rightarrow\quad \lambda = \dfrac{v}{f}
        note: The relationship A1 established, rearranged for the wavelength.
      - math: \lambda_1 = \dfrac{340}{100} = 3.4\ \text{m} \qquad \lambda_2 = \dfrac{340}{1700} = 0.20\ \text{m}
        note: The bass line's wavelength and the vocals' wavelength, from the same relationship.
      - note: The bass wavelength is about the width of the doorway. The vocals' wavelength is far smaller.
      - note: The bass line diffracts more strongly through the doorway.
  - ask: A low wall stands between two people. One can hear the other's voice clearly around the wall, but cannot see them. Explain this difference, referring to diffraction and to the wavelengths of sound and light.
    grade: merit
    working:
      - note: 'The voice''s wavelength, around $0.1$ to $1\ \text{m}$, is about the size of the wall, so the sound diffracts strongly around the edges. Each edge of the wall acts as the edge of a slit of infinite width.'
      - note: Light's wavelength, around $5 \times 10^{-7}\ \text{m}$, is far smaller than the wall. It diffracts by an immeasurably small amount, travels on in a straight line, and leaves a sharp shadow.
      - note: The voice diffracts around the wall to reach the listener. The light that would let the listener see the speaker does not.
```

Diffraction is a property of a single wave passing an edge, whatever the edge belongs to: a gap in a barrier, an obstacle, or the mouth of a loudspeaker. Two edges or two separate sources, close enough for their diffracted waves to overlap, bring a second question. Not how far one wave has spread, but what happens where two spread-out waves arrive at the same point together.

---

## Two-source interference

Two sources that produce waves of the same frequency, vibrating together in phase, send out two overlapping sets of circular wavefronts. At most points in the overlap the two waves arrive neither perfectly in step nor perfectly opposed. Along certain lines radiating out from between the two sources, they do. Superposition, from A2, decides what happens where they meet.

Where a crest from one source arrives with a crest from the other, the two displacements add. This is **constructive interference**, with a large combined amplitude, heard as loud sound or seen as a large water wave. Where a crest from one source arrives with a trough from the other, the two displacements cancel. This is **destructive interference**, with little or no combined amplitude, heard as quiet or seen as still water. A line of points with constructive interference is an **antinodal line**. A line with destructive interference is a **nodal line**.

A ripple tank with two dippers vibrating together shows this pattern. Lines of larger disturbance fan out from between the dippers, with narrow wedges of nearly still water between them. The disturbed lines are the antinodal lines. The still wedges are the nodal lines.

```figure
caption: Path difference to one point
steps:
  - graph:
      domain: [-1, 6]
      range: [-2, 3.5]
      points:
        - at: [0, 1]
          label: S1
        - at: [0, -1]
          label: S2
        - at: [4.7, 2.75]
          label: P
      segments:
        - from: [0, 1]
          to: [4.7, 2.75]
          label: d1
        - from: [0, -1]
          to: [4.7, 2.75]
          label: d2
    note: Two sources vibrating in phase, and one point P where their waves overlap. The distances d1 and d2 are unequal, because P is not midway between the sources.
  - math: d_1 = 5.0\ \text{m}, \qquad d_2 = 6.0\ \text{m}
    note: The two distances from the sources to P, measured along the two segments above.
  - math: d_2 - d_1 = 1.0\ \text{m}
    note: The path difference. The wave from S2 travels this much further to reach P than the wave from S1.
  - math: \dfrac{d_2 - d_1}{\lambda} = \dfrac{1.0}{1.0} = 1
    note: For a wavelength of $1.0\ \text{m}$, the path difference is one whole wavelength, so P lies on an antinodal line. A different wavelength through the same geometry could put P on a nodal line.
```

A point's **path difference** decides which kind of line it sits on. The path difference is how much further one wave travels to reach that point than the other. Two waves that leave their sources in phase arrive in phase again only if the extra distance is a whole number of wavelengths. The extra distance is then whole cycles, so the two crests are still together. A point lies on an antinodal line where its path difference $d_2 - d_1$ is $n\lambda$, for $n = 0, 1, 2, \dots$. A point lies on a nodal line where the path difference is an odd number of half wavelengths, $\left(n - \dfrac{1}{2}\right)\lambda$ for $n = 1, 2, 3, \dots$. The extra distance then leaves the waves half a cycle apart, crest meeting trough.

The line directly between the two sources, equidistant from each, has a path difference of zero. This is the $n = 0$ case, always an antinodal line whatever the wavelength or the source separation. Every other antinodal line, and every nodal line, is counted outward from that central one.

```practice
caption: antinodal and nodal lines
questions:
  - ask: State the condition on the path difference from two in-phase sources for a point to lie on an antinodal line, and for a point to lie on a nodal line.
    grade: achieved
    working:
      - note: A point lies on an antinodal line where its path difference is a whole number of wavelengths, $n\lambda$ for $n = 0, 1, 2, \dots$
      - note: A point lies on a nodal line where its path difference is an odd number of half wavelengths, $\left(n - \dfrac{1}{2}\right)\lambda$ for $n = 1, 2, 3, \dots$
  - ask: Two speakers, in phase, emit sound of wavelength $0.40\ \text{m}$. At point R, the distance from speaker 1 is $3.0\ \text{m}$ and from speaker 2 is $3.8\ \text{m}$. State whether R lies on an antinodal or a nodal line.
    grade: achieved
    working:
      - math: 'd_2 - d_1 = n\lambda \quad\text{or}\quad d_2 - d_1 = \left(n - \tfrac{1}{2}\right)\lambda'
        note: The antinodal condition and the nodal condition. The path difference decides which one this point meets.
      - math: d_2 - d_1 = 3.8 - 3.0 = 0.80\ \text{m}
      - math: \dfrac{0.80}{0.40} = 2.0\lambda
      - note: R lies on an antinodal line. The waves arrive in phase, so the interference is constructive.
  - ask: Two speakers, in phase, emit sound of wavelength $0.50\ \text{m}$. At point P, the distance from speaker 1 is $4.00\ \text{m}$ and from speaker 2 is $5.25\ \text{m}$. State whether P lies on an antinodal or a nodal line.
    grade: merit
    working:
      - math: 'd_2 - d_1 = n\lambda \quad\text{or}\quad d_2 - d_1 = \left(n - \tfrac{1}{2}\right)\lambda'
      - math: d_2 - d_1 = 5.25 - 4.00 = 1.25\ \text{m}
        note: The path difference is the difference between the two distances travelled.
      - math: '\dfrac{1.25}{0.50} = 2.5\lambda = \left(3 - \dfrac{1}{2}\right)\lambda'
        note: An odd number of half wavelengths.
      - note: P lies on a nodal line. A crest arrives with a trough, so the interference is destructive.
  - ask: Two loudspeakers on a stage play the same single frequency, in phase, at the same volume. A student walks slowly along a line parallel to the stage, well out in front of it. Explain the pattern of loud and quiet sound the student notices while walking, in terms of path difference.
    grade: excellence
    from: "2024"
    working:
      - note: Where the extra distance to one speaker is a whole number of wavelengths, $n\lambda$, the two waves arrive in phase and add. This is constructive interference, heard as loud sound.
      - note: Between those positions the path difference is an odd number of half wavelengths, $\left(n - \dfrac{1}{2}\right)\lambda$. A crest from one speaker meets a trough from the other and the waves cancel. This is destructive interference, heard as quiet.
      - note: The path difference changes smoothly as the student walks, through every value of $n\lambda$ and $\left(n - \dfrac{1}{2}\right)\lambda$ in turn. The student passes alternately through loud antinodal lines and quiet nodal lines.
```

A stable pattern of antinodal and nodal lines needs two conditions at once: the same frequency, so the wavelengths match, and a constant phase relationship, so the pattern does not drift while it is observed.

---

## What changes the pattern spacing

The antinodal and nodal lines fan out from between the two sources. Their spacing depends on two things: the wavelength, and the distance between the sources.

A longer wavelength needs a wider angle from the centre line before the path difference reaches a full $\lambda$. So the antinodal lines fan out further apart, and the pattern spreads wider. A shorter wavelength reaches the same path difference over a narrower angle, and packs the lines closer together.

Sources further apart produce a bigger path difference in a given direction from the centre line. The same number of wavelengths of path difference is reached at a smaller angle. The lines pack closer together, and more of them fit between the sources. Sources closer together spread the lines wider apart, and fewer fit in the same region.

Neither change moves the central antinodal line. Its path difference is zero whatever $\lambda$ or the source separation. Both changes move only the lines counted outward from it.

Two identical radio transmitters many wavelengths apart pack several nodal dead zones into the region between them. The same two transmitters within a few wavelengths of each other spread the nodal lines wide apart, and leave only one or two dead zones over a much larger area. Broadcast engineers separate identical transmitters widely, or put them on different frequencies, to avoid predictable dead zones.

```practice
caption: what changes the spacing
questions:
  - ask: State whether the spacing between adjacent antinodal lines gets wider or narrower as the wavelength increases, with the source separation unchanged.
    grade: achieved
    working:
      - note: Wider. A longer wavelength needs a bigger angle from the centre line before the path difference reaches one whole wavelength, so the antinodal lines fan out further apart.
  - ask: Explain why the central line directly between two in-phase sources is always an antinodal line, whatever their wavelength or separation.
    grade: achieved
    working:
      - math: d_2 - d_1 = 0\ \text{m}
        note: Every point on the central line is the same distance from both sources.
      - math: '0 = 0\lambda \;\Rightarrow\; n = 0'
      - note: A path difference of zero meets the antinodal condition for any wavelength, so the central line is always antinodal.
  - ask: Two sources are moved further apart, without changing the frequency they emit. Explain what happens to the number of nodal lines between the sources.
    grade: merit
    working:
      - note: The source separation sets the greatest path difference available, so moving the sources apart raises it.
      - note: More values of $n\lambda$ and $\left(n - \dfrac{1}{2}\right)\lambda$ fit within that larger maximum.
      - note: More nodal lines, and more antinodal lines, appear between the sources, more closely spaced.
```

---

## Practice

```practice
questions:
  - ask: State the two conditions two wave sources must satisfy to produce a stable pattern of antinodal and nodal lines.
    grade: achieved
    working:
      - note: The same frequency, and so the same wavelength.
      - note: A constant phase relationship, in phase or with a fixed phase difference.
  - ask: People standing around the corner of a building can hear a band playing on the far side, though they cannot see it. Name the wave phenomenon responsible, and state the condition on the wavelength that makes it noticeable.
    grade: achieved
    working:
      - note: Diffraction. The sound spreads around the edge of the building into the region a straight line would leave in shadow.
      - note: Diffraction is noticeable when the wavelength is about the size of the obstacle or gap, or larger. Sound's wavelength is about the size of a building's corner, and light's is far smaller.
  - ask: State what is meant by the path difference at a point in a two-source interference pattern.
    grade: achieved
    working:
      - note: The path difference is how much further the wave from one source travels to reach that point than the wave from the other source, $d_2 - d_1$.
  - ask: A marina entrance is $25\ \text{m}$ wide. State whether an ocean swell of wavelength $30\ \text{m}$ or a wind chop of wavelength $2.0\ \text{m}$ diffracts more strongly as it enters, and why.
    grade: achieved
    working:
      - note: The swell's $30\ \text{m}$ wavelength is about the width of the entrance, so the swell diffracts strongly.
      - note: The chop's $2.0\ \text{m}$ wavelength is far smaller than the entrance, so the chop diffracts weakly and carries on mostly straight.
  - ask: Two wave sources in phase produce sound of wavelength $0.80\ \text{m}$. At point Q the path difference is $2.4\ \text{m}$. State whether Q lies on an antinodal or a nodal line.
    grade: achieved
    working:
      - math: 'd_2 - d_1 = n\lambda \quad\text{or}\quad d_2 - d_1 = \left(n - \tfrac{1}{2}\right)\lambda'
      - math: \dfrac{2.4}{0.80} = 3.0\lambda
      - note: Q lies on an antinodal line. The waves arrive in phase, so the interference is constructive.
  - ask: A ute's stereo plays bass at $85\ \text{Hz}$ and treble at $3400\ \text{Hz}$, both travelling through air at $340\ \text{m s}^{-1}$. The speaker grille is $0.30\ \text{m}$ wide. Calculate each wavelength and state which is diffracted more strongly as it leaves the grille.
    grade: merit
    working:
      - math: v = f\lambda \quad\Rightarrow\quad \lambda = \dfrac{v}{f}
      - math: \lambda_{bass} = \dfrac{340}{85} = 4.0\ \text{m} \qquad \lambda_{treble} = \dfrac{340}{3400} = 0.10\ \text{m}
      - math: '0.30\ \text{m} \ll \lambda_{bass}, \qquad 0.30\ \text{m} \gg \lambda_{treble}'
        note: The grille is narrow compared with the bass wavelength but wide compared with the treble wavelength.
      - note: The bass note diffracts more strongly, and spreads in all directions from the grille.
  - ask: A wireless drone controller broadcasts at a frequency of $2.40 \times 10^9\ \text{Hz}$, at the speed of electromagnetic waves, $3.00 \times 10^8\ \text{m s}^{-1}$. Calculate the wavelength of the signal, and state whether it diffracts strongly or weakly around a $1.2\ \text{m}$ wide shed wall standing between the drone and its controller.
    grade: merit
    working:
      - math: v = f\lambda \quad\Rightarrow\quad \lambda = \dfrac{v}{f}
      - math: \lambda = \dfrac{3.00 \times 10^8}{2.40 \times 10^9} = 0.125\ \text{m}
      - math: '0.125\ \text{m} \ll 1.2\ \text{m}'
        note: The wavelength is far smaller than the wall.
      - note: The signal diffracts only weakly around the wall, and is largely blocked.
  - ask: Two speakers, in phase, both emit sound of frequency $500\ \text{Hz}$ into air at $340\ \text{m s}^{-1}$. At point S, the path difference is $1.02\ \text{m}$. Calculate the wavelength, and state whether S lies on an antinodal or a nodal line.
    grade: merit
    working:
      - math: v = f\lambda \quad\Rightarrow\quad \lambda = \dfrac{v}{f}
      - math: \lambda = \dfrac{340}{500} = 0.68\ \text{m}
        note: Find the wavelength first, then count the path difference in wavelengths.
      - math: 'd_2 - d_1 = n\lambda \quad\text{or}\quad d_2 - d_1 = \left(n - \tfrac{1}{2}\right)\lambda'
      - math: '\dfrac{1.02}{0.68} = 1.5\lambda = \left(2 - \dfrac{1}{2}\right)\lambda'
      - note: S lies on a nodal line. A crest arrives with a trough, so the interference is destructive.
  - ask: At a school gala, a sound system plays music near the hall. Around one corner of the hall, at point B, both the bass and the higher vocal line can be heard. A little further round, at point A, only the deep bass line can be heard clearly. Name the phenomenon responsible, and explain the difference between the two points.
    grade: merit
    from: "2023"
    working:
      - note: Diffraction. The sound spreads around the corner of the hall.
      - note: The bass line's low frequency gives it a long wavelength, so it diffracts strongly at the corner and reaches far around it.
      - note: The vocal line's higher frequency gives it a shorter wavelength, so it diffracts less and reaches only point B, closer to the opening.
      - note: Point A, further round the corner, receives only the more strongly diffracted bass.
  - ask: A farm uses two fixed-wireless broadband antennas, mounted on the same frequency, to cover dead spots in signal across a paddock. Explain how the two antennas emitting radio waves of the same frequency, in phase, can create spots of strong signal and spots of weak or no signal between them.
    grade: excellence
    from: "2025"
    working:
      - note: The two antennas emit waves of the same frequency in phase, so wherever the waves overlap they interfere. The path difference from the two antennas fixes the kind of interference at each spot.
      - note: Where the path difference is a whole number of wavelengths, $n\lambda$, the crest of one antenna's wave arrives with the crest of the other and the two amplitudes add. This is constructive interference, a spot of strong signal.
      - note: Where the path difference is an odd number of half wavelengths, $\left(n - \dfrac{1}{2}\right)\lambda$, the crest of one arrives with the trough of the other and the two amplitudes cancel. This is destructive interference, a spot of weak or no signal.
      - note: Each spot's position fixes its path difference, so the strong and weak spots hold their places across the paddock.
  - ask: Two loudspeakers playing the same frequency, in phase, are moved to twice their original distance apart, without changing their frequency. A closed door nearby has a $0.40\ \text{m}$ gap underneath it. Explain what happens to (a) the spacing of the nodal lines between the speakers, and (b) the amount the sound diffracts through the gap under the door.
    grade: excellence
    working:
      - note: (a) The spacing of the nodal lines depends on the wavelength and the source separation. Doubling the separation roughly halves the angle needed to reach each extra wavelength of path difference.
      - note: The nodal lines pack about twice as closely together.
      - note: (b) Diffraction through the gap depends only on the wavelength and the gap width, and neither has changed. The source separation plays no part in a single wave's diffraction through one gap.
      - note: The amount the sound diffracts under the door is unchanged.
  - ask: A school hall has two open doorways on the same wall. A brass band inside plays a single sustained note at a constant volume. Students walking along the corridor outside notice the sound getting loud and quiet as they pass the doorways. Explain this, describing the physics happening at each doorway and then between them.
    grade: excellence
    from: "2023"
    working:
      - note: Each doorway diffracts the sound passing through it, so the sound spreading into the corridor behaves as though each doorway were a source of its own.
      - note: The two diffracted waves overlap in the corridor and interfere.
      - note: Where the path difference to the two doorways is a whole number of wavelengths, $n\lambda$, the waves arrive in phase and add. This is constructive interference, a loud patch.
      - note: Where it is an odd number of half wavelengths, $\left(n - \dfrac{1}{2}\right)\lambda$, a crest meets a trough and the waves cancel. This is destructive interference, a quiet patch on a nodal line.
      - note: A listener walking past the doorways passes through the alternating antinodal and nodal lines, loud then quiet in turn.
```

---

## Summary

Diffraction is a single wave spreading through a gap or round an edge. Interference is what happens where two such spread-out waves overlap. Diffraction through a gap is strongest when the gap is about the wavelength, or narrower. A wave spreads well around an obstacle about its wavelength in size, or smaller. Each edge of the obstacle diffracts the wave like the edge of an infinitely wide slit. A gap or an obstacle much larger than $\lambda$ leaves the wave almost undisturbed.

Where two in-phase sources overlap, a point's path difference decides the interference there. A whole number of wavelengths gives an antinodal line, constructive interference and a large amplitude. An odd number of half wavelengths gives a nodal line, destructive interference and no amplitude. A longer wavelength or a smaller source separation spreads these lines further apart. A shorter wavelength or a wider separation packs them closer together.

The next lesson turns from these qualitative pictures to a quantitative one. It finds what happens to a single wave's speed, wavelength and direction at a boundary into a different medium, and uses Snell's law to calculate the angles.
