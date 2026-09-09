# A3—Diffraction and interference

---

A2 showed two pulses meeting on a rope: for the moment they overlap, their displacements add, and each pulse continues afterward as though the other had never been there. Two sources broadcasting the same continuous wave overlap in exactly this way, but continuously, at a fixed pattern of points rather than for a single passing moment — because each source's wave spreads out from where it started, across a whole region, rather than travelling along one line. Diffraction is that same spreading forced on a wave where it passes through a gap or past an edge, and it is how a gap in a barrier becomes a spreading source of its own. Where two spread-out waves overlap, some points receive two crests together and some receive a crest and a trough together, and which happens at a given point depends only on how far that point sits from each source.

The standard limits both ideas to their simplest case: diffraction through a single slit, and interference from exactly two sources of the same frequency, treated qualitatively rather than through the double-slit fringe-spacing equation that belongs to a later level. Both ideas still use $v = f\lambda$ from A1 — a gap's width is only ever meaningful next to a wavelength, and a path difference is only ever meaningful next to one. The wavefronts A1 drew as expanding circles are the geometry both ideas describe in words here: a diffracted wavefront is one that has been forced to curve where it left a gap, and a path difference is measured along the straight lines from two sources to the point the wavefronts are being compared at.

---

## Diffraction through a gap

A wave passing through a gap, or past the edge of an obstacle, does not carry on as a single straight-edged beam. It spreads into the region beyond the gap that a straight line through it would leave in shadow. This spreading is **diffraction**, and how much of it happens depends on the width of the gap compared with the wavelength $\lambda$ of the wave passing through.

Diffraction is strongest when the gap is about the same width as $\lambda$, or narrower: the wave spreads through nearly the full half-circle beyond the gap. Where the gap is much wider than $\lambda$, the wave passes through with almost no change of direction, spreading only a little at the two edges and travelling on largely as before. The comparison is always against $\lambda$, never against a fixed width — a gap that is wide for one wave can be narrow for another, depending only on the wavelength of what is passing through it.

A swell entering a harbour through an entrance comparable in width to its wavelength spreads into the harbour as an almost semicircular wavefront, reaching the whole shoreline. A shorter, choppier wave entering the same gap is barely bent at all, and carries on mostly in the direction it entered. The same gap diffracts the two waves differently because it is being compared with two different wavelengths.

A ripple tank with a barrier and a narrow gap shows the same effect directly: straight wavefronts entering the gap emerge on the far side as expanding circular arcs, centred on the gap itself, however straight they were before reaching it. Widening the gap, or shortening the wavelength, straightens the emerging wavefronts back out toward the direction the wave was already travelling in.

### Diffraction around an obstacle

A gap is not the only shape that diffracts a wave. Where a wave meets a barrier of finite size — a building, a rock, a person — some of the wave bends around the edges into the region a straight line from the source would leave in shadow. The 2026 specification treats this case as a slit of infinite width: the open water or air on either side of the barrier behaves as a gap so wide that its two edges act separately, and each of the barrier's edges diffracts the wave exactly as the edge of a gap does. A wave with a wavelength comparable to or larger than the obstacle's size spreads well around it and is detected in the shadow region; a wave much shorter than the obstacle carries on past it in a mostly straight line, leaving a sharper shadow behind the obstacle.

A long-wavelength radio signal reaches into a valley that a hill hides from the transmitter's direct line of sight, bending round the hill by diffraction, while a much shorter-wavelength signal aimed at the same hill is blocked and leaves a sharper radio shadow behind it. The same obstacle diffracts each signal by a different amount, exactly as the same harbour entrance diffracts a long swell more strongly than a short chop.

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
      - note: The waves diffract strongly, spreading through nearly the full half-circle beyond the gap.
  - ask: A hall's doorway is $3.0\ \text{m}$ wide. The bass line from the sound system inside has a frequency of $100\ \text{Hz}$ and the vocals have a frequency of $1700\ \text{Hz}$. Both travel through air at $340\ \text{m s}^{-1}$. Calculate the wavelength of each, and state which is diffracted more strongly through the doorway.
    grade: merit
    working:
      - math: v = f\lambda \quad\Rightarrow\quad \lambda = \dfrac{v}{f}
        note: The relationship A1 established, rearranged for the wavelength.
      - math: \lambda_1 = \dfrac{340}{100} = 3.4\ \text{m} \qquad \lambda_2 = \dfrac{340}{1700} = 0.20\ \text{m}
        note: The bass line's wavelength and the vocals' wavelength, from the same relationship.
      - note: The bass wavelength is about the width of the doorway; the vocals' wavelength is far smaller than it.
      - note: The bass line diffracts more strongly through the doorway.
  - ask: A low wall stands between two people. One can hear the other's voice clearly around the wall, but cannot see them. Explain this difference, referring to diffraction and to the wavelengths of sound and light.
    grade: merit
    working:
      - note: 'The voice''s wavelength, around $0.1$ to $1\ \text{m}$, is comparable to the size of the wall, so the sound diffracts strongly around the edges — each edge of the wall acts as the edge of a slit of infinite width.'
      - note: Light's wavelength, around $5 \times 10^{-7}\ \text{m}$, is far smaller than the wall, so it diffracts by an immeasurably small amount and travels on in a straight line, leaving a sharp shadow.
      - note: The voice diffracts around the wall to reach the listener; the light that would let the listener see the speaker does not.
```

Diffraction is a property of a single wave passing an edge, whatever produces it — a gap in a barrier, the far side of an obstacle, or the mouth of a loudspeaker. Two edges or two separate sources, close enough together for their diffracted waves to overlap, bring a second question: not how far one wave has spread, but what happens where two spread-out waves from different sources arrive at the same point together.

---

## Two-source interference

Two sources producing waves of the same frequency, vibrating together, in phase, send out two overlapping sets of circular wavefronts. At most points in the overlap the two waves arrive neither perfectly in step nor perfectly opposed, but along certain lines radiating out from between the two sources, they do, and superposition (A2) decides what happens where they meet.

Where a crest from one source arrives together with a crest from the other, the two displacements add: **constructive interference**, and a large combined amplitude — heard as loud sound, seen as a large combined water wave. Where a crest from one source arrives together with a trough from the other, the two displacements cancel: **destructive interference**, and little or no combined amplitude — heard as quiet, seen as still water. A line of points where the constructive addition happens is an **antinodal line**; a line where the destructive cancellation happens is a **nodal line**.

A ripple tank with two dippers vibrating together shows this pattern directly: lines of visibly larger disturbance fan out from between the dippers, with narrow wedges of nearly still water between them. The disturbed lines are the antinodal lines, and the still wedges are the nodal lines.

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
    note: Two sources vibrating in phase, and one point P where their waves overlap. The distances d1 and d2 are unequal, since P does not sit midway between the sources.
  - math: d_1 = 5.0\ \text{m}, \qquad d_2 = 6.0\ \text{m}
    note: The two distances from the sources to P, measured along the two segments above.
  - math: d_2 - d_1 = 1.0\ \text{m}
    note: The path difference — how much further the wave from S2 has travelled to reach P than the wave from S1.
  - math: \dfrac{d_2 - d_1}{\lambda} = \dfrac{1.0}{1.0} = 1
    note: For a wavelength of $1.0\ \text{m}$, the path difference is one whole wavelength, so P lies on an antinodal line — but a different wavelength through the same geometry could put P on a nodal line instead.
```

What decides which kind of line a point sits on is its **path difference**: how much further one wave has travelled to reach that point than the other. Two waves that leave their sources in phase arrive in phase again only if the extra distance one has travelled is a whole number of wavelengths — the extra distance amounts to whole cycles, so the two crests are still together. A point lies on an antinodal line where its path difference $d_2 - d_1$ is $n\lambda$, for $n = 0, 1, 2, \dots$. A point lies on a nodal line where the path difference is an odd number of half wavelengths, $\left(n - \dfrac{1}{2}\right)\lambda$ for $n = 1, 2, 3, \dots$ — the extra distance leaves the waves exactly half a cycle apart, crest meeting trough.

The line directly between the two sources, equidistant from each, has a path difference of zero — the $n = 0$ case, always an antinodal line whatever the wavelength or the source separation. Every other antinodal line, and every nodal line, is counted outward from that central one.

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
        note: The antinodal condition and the nodal condition — the path difference decides which of the two this point meets.
      - math: d_2 - d_1 = 3.8 - 3.0 = 0.80\ \text{m}
      - math: \dfrac{0.80}{0.40} = 2.0\lambda
      - note: R lies on an antinodal line — the waves arrive in phase, constructive interference.
  - ask: Two speakers, in phase, emit sound of wavelength $0.50\ \text{m}$. At point P, the distance from speaker 1 is $4.00\ \text{m}$ and from speaker 2 is $5.25\ \text{m}$. State whether P lies on an antinodal or a nodal line.
    grade: merit
    working:
      - math: 'd_2 - d_1 = n\lambda \quad\text{or}\quad d_2 - d_1 = \left(n - \tfrac{1}{2}\right)\lambda'
      - math: d_2 - d_1 = 5.25 - 4.00 = 1.25\ \text{m}
        note: The path difference is the difference between the two distances travelled.
      - math: '\dfrac{1.25}{0.50} = 2.5\lambda = \left(3 - \dfrac{1}{2}\right)\lambda'
        note: An odd number of half wavelengths.
      - note: P lies on a nodal line — a crest arrives with a trough, destructive interference.
  - ask: Two loudspeakers on a stage play the same single frequency, in phase, at the same volume. A student walks slowly along a line parallel to the stage, well out in front of it. Explain the pattern of loud and quiet sound the student notices while walking, in terms of path difference.
    grade: excellence
    from: "2024"
    working:
      - note: Where the student stands so that the extra distance to one speaker is a whole number of wavelengths, $n\lambda$, the two waves arrive in phase and add — constructive interference, heard as loud sound.
      - note: Between those positions the path difference is an odd number of half wavelengths, $\left(n - \dfrac{1}{2}\right)\lambda$, so a crest from one speaker meets a trough from the other and the waves cancel — destructive interference, heard as quiet.
      - note: The path difference changes smoothly as the student walks, passing through every value of $n\lambda$ and $\left(n - \dfrac{1}{2}\right)\lambda$ in turn, so the student passes alternately through loud antinodal lines and quiet nodal lines.
```

A stable pattern of antinodal and nodal lines needs both conditions at once: the same frequency, so the wavelength matches, and a constant phase relationship, so the whole pattern does not drift while it is being observed.

---

## What changes the pattern spacing

The antinodal and nodal lines fan out from between the two sources, and how tightly they are spaced depends on two things: the wavelength, and how far apart the sources are.

A longer wavelength needs a wider angle from the centre line before the path difference builds up to a full $\lambda$, so the antinodal lines fan out further apart and the whole pattern spreads wider. A shorter wavelength reaches that same path difference over a narrower angle, packing the antinodal and nodal lines closer together.

Sources placed further apart produce a bigger maximum path difference in a given direction away from the centre line, so the same number of wavelengths of path difference is reached at a smaller angle — the lines pack closer together, and more of them fit into the region between the sources. Sources placed closer together spread the same lines wider apart, with fewer fitting into the same region.

Neither change moves the central antinodal line itself, since its path difference is zero regardless of $\lambda$ or the source separation — both changes move only the lines counted outward from it.

Two identical radio transmitters spaced many wavelengths apart pack several nodal dead zones into the region between them; the same two transmitters moved to within a few wavelengths of each other spread the same nodal lines wide apart, leaving only one or two dead zones over a much larger area. Broadcast engineers separate identical transmitters by more than this, or put them on different frequencies altogether, precisely to avoid predictable dead zones of this kind.

```practice
caption: what changes the spacing
questions:
  - ask: State whether the spacing between adjacent antinodal lines gets wider or narrower as the wavelength increases, with the source separation unchanged.
    grade: achieved
    working:
      - note: Wider — a longer wavelength needs a bigger angle from the centre line before the path difference reaches one whole wavelength, so the antinodal lines fan out further apart.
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
      - note: The greatest path difference available is set by the source separation, so moving the sources apart raises it.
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
      - note: A constant phase relationship — in phase, or holding a fixed phase difference.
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
      - note: Q lies on an antinodal line — the waves arrive in phase, constructive interference.
  - ask: A ute's stereo plays bass at $85\ \text{Hz}$ and treble at $3400\ \text{Hz}$, both travelling through air at $340\ \text{m s}^{-1}$. The speaker grille is $0.30\ \text{m}$ wide. Calculate each wavelength and state which is diffracted more strongly as it leaves the grille.
    grade: merit
    working:
      - math: v = f\lambda \quad\Rightarrow\quad \lambda = \dfrac{v}{f}
      - math: \lambda_{bass} = \dfrac{340}{85} = 4.0\ \text{m} \qquad \lambda_{treble} = \dfrac{340}{3400} = 0.10\ \text{m}
      - math: '0.30\ \text{m} \ll \lambda_{bass}, \qquad 0.30\ \text{m} \gg \lambda_{treble}'
        note: The grille is narrow compared with the bass wavelength but wide compared with the treble wavelength.
      - note: The bass note diffracts more strongly, spreading in all directions from the grille.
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
        note: The wavelength has to be found before the path difference can be counted in wavelengths.
      - math: 'd_2 - d_1 = n\lambda \quad\text{or}\quad d_2 - d_1 = \left(n - \tfrac{1}{2}\right)\lambda'
      - math: '\dfrac{1.02}{0.68} = 1.5\lambda = \left(2 - \dfrac{1}{2}\right)\lambda'
      - note: S lies on a nodal line — a crest arrives with a trough, destructive interference.
  - ask: At a school gala, a sound system plays music near the hall. Around one corner of the hall, at point B, both the bass and the higher vocal line can be heard; a little further round, at point A, only the deep bass line can be heard clearly. Name the phenomenon responsible, and explain the difference between the two points.
    grade: merit
    from: "2023"
    working:
      - note: Diffraction — the sound spreads around the corner of the hall.
      - note: The bass line's low frequency gives it a long wavelength, so it diffracts strongly at the corner and reaches far around it.
      - note: The vocal line's higher frequency gives it a shorter wavelength, so it diffracts less, reaching only point B, closer to the opening.
      - note: Point A, further round the corner, receives only the more strongly diffracted bass.
  - ask: A farm uses two fixed-wireless broadband antennas, mounted on the same frequency, to cover dead spots in signal across a paddock. Explain how the two antennas emitting radio waves of the same frequency, in phase, can create spots of strong signal and spots of weak or no signal between them.
    grade: excellence
    from: "2025"
    working:
      - note: The two antennas emit waves of the same frequency in phase, so wherever the waves overlap they interfere, and the kind of interference at a spot is fixed by its path difference from the two antennas.
      - note: At a spot where the path difference is a whole number of wavelengths, $n\lambda$, the crest of one antenna's wave arrives together with the crest of the other and the two amplitudes add — constructive interference, a spot of strong signal.
      - note: At a spot where the path difference is an odd number of half wavelengths, $\left(n - \dfrac{1}{2}\right)\lambda$, the crest of one arrives with the trough of the other and the two amplitudes cancel — destructive interference, a spot of weak or no signal.
      - note: Each spot's path difference is fixed by where it sits, so the strong and weak spots hold their places across the paddock.
  - ask: Two loudspeakers playing the same frequency, in phase, are moved to twice their original distance apart, without changing their frequency. A closed door nearby has a $0.40\ \text{m}$ gap underneath it. Explain what happens to (a) the spacing of the nodal lines between the speakers, and (b) the amount the sound diffracts through the gap under the door.
    grade: excellence
    working:
      - note: (a) The spacing of the nodal lines depends on both the wavelength and the source separation, and doubling the separation roughly halves the angle needed to reach each extra wavelength of path difference.
      - note: The nodal lines pack about twice as closely together.
      - note: (b) Diffraction through the gap depends only on the wavelength and the gap width, and neither has changed — the source separation plays no part in a single wave's diffraction through one gap.
      - note: The amount the sound diffracts under the door is unchanged.
  - ask: A school hall has two open doorways on the same wall. A brass band inside plays a single sustained note at a constant volume. Students walking along the corridor outside notice the sound getting loud and quiet as they pass the doorways. Explain this, describing the physics happening at each doorway and then between them.
    grade: excellence
    from: "2023"
    working:
      - note: Each doorway diffracts the sound passing through it, so the sound spreading into the corridor behaves as though each doorway were a source of its own.
      - note: The two diffracted waves overlap in the corridor and interfere.
      - note: Where the path difference to the two doorways is a whole number of wavelengths, $n\lambda$, the waves arrive in phase and add — constructive interference, a loud patch.
      - note: Where it is an odd number of half wavelengths, $\left(n - \dfrac{1}{2}\right)\lambda$, a crest meets a trough and the waves cancel — destructive interference, a quiet patch on a nodal line.
      - note: Walking past the doorways carries a listener through the alternating antinodal and nodal lines — loud, then quiet, in turn.
```

---

## Summary

Diffraction is a single wave spreading through a gap or round an edge; interference is what happens where two such spread-out waves overlap. Diffraction through a gap is strongest when the gap is comparable to the wavelength, or narrower. A wave spreads well around an obstacle comparable to its wavelength, or smaller — each of the obstacle's edges diffracting the wave like the edge of an infinitely wide slit — while a gap or an obstacle much larger than $\lambda$ leaves the wave travelling on almost undisturbed.

Where two in-phase sources overlap, a point's path difference decides which interference it sees: a whole number of wavelengths gives an antinodal line, constructive interference and a large amplitude; an odd number of half wavelengths gives a nodal line, destructive interference and none. A longer wavelength or a smaller source separation spreads these lines further apart; a shorter wavelength or a wider separation packs them closer together.

The next lesson turns from these qualitative pictures of overlapping waves to a quantitative one: what happens to a single wave's speed, wavelength and direction crossing a boundary into a different medium, using Snell's law to find angles precisely rather than describe them.
