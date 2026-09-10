# B4—Lenses

---

A lens bends light by refraction at a curved surface. A mirror bends light by reflection. The image a lens forms follows the same two ideas as the mirror in B3: a focal length, which measures how strongly the lens bends light, and an equation that gives the image distance from the object distance. The lens equation, the magnification and the sign convention are the same as for a mirror. Only the lens is new, and the two rays that locate an image through it.

This is the standard's last lesson. Three cases cover everything a lens can do: a converging lens with the object beyond its focal length, the same lens with the object inside its focal length, and a diverging lens, which behaves the same way whatever the object distance.

---

## Two kinds of lens

A convex lens is thicker through the middle than at its edges. Parallel rays that pass through it bend together and meet at one point on the far side. That point is the focal point, and the distance from the lens to it is the focal length. Light really passes through this focal point. This is a **converging lens**. A concave lens is thinner through the middle than at its edges. Parallel rays that pass through it spread apart. They leave the lens as if they had come from one point on the near side, the side the light came from. That point is the focal point of a diverging lens, and no light passes through it. This is a **diverging lens**. A more sharply curved lens bends light more strongly, so its focal length is shorter. A flatter lens of the same shape bends light more gently, so its focal length is longer.

The names for lenses are the opposite of the names for mirrors. A concave mirror curves inward and is the converging mirror. A convex lens bulges outward in the middle and is the converging lens. The sign convention depends on what the lens does to light, not on its name, so it is the same as for a mirror. A real image forms where light really meets, so a screen placed there shows the image. A virtual image forms where light only appears to come from, so no screen can show it. The object distance $d_o$ is always positive. The image distance $d_i$ is positive for a real image and negative for a virtual image. The focal length $f$ is positive for a converging lens and negative for a diverging lens. The equations are the same as for a mirror,
$$\dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i} \qquad m = \dfrac{d_i}{d_o} = \dfrac{h_i}{h_o}.$$
The sign of the magnification $m$ always matches the sign of $d_i$, because $d_o$ is always positive. A real image is always inverted. A virtual image is always upright. So the sign of $d_i$ tells you whether the image is upright or inverted, before any height is calculated.

An image forms where rays that leave one point on the object meet again. Any two rays from that point are enough to find the image. Three rays are simple enough to draw with a ruler and no calculation.

- A ray parallel to the axis. A converging lens bends it through the focal point on the far side. A diverging lens bends it as if it had come from the focal point on the near side.
- A ray aimed at the centre of the lens. It passes straight through, undeviated, with no change of direction.
- A ray through the near focal point of a converging lens, or aimed at the far focal point of a diverging lens. The lens bends it parallel to the axis.

Any two of the three rays locate the image. Every diagram in this lesson uses the same two: the parallel ray and the central ray.

Every ray passes through the lens and continues on the far side. No ray returns the way it came. A mirror diagram is the opposite: every ray reflects back to the side it came from. The 2024 report puts candidates who *could draw ray diagrams for lenses and mirrors correctly and not mix up the two* on its Merit list. The mistake it describes is a lens diagram with rays that bounce back, or a mirror diagram with rays that pass through.

---

## The object outside the focal length

A convex lens in a slide projector has focal length $4.0\ \text{cm}$. The slide is $6.0\ \text{cm}$ from the lens, beyond the focal length. The lens equation gives the image distance, in the same way as the mirror equation does for a mirror.

```figure
caption: Finding a real image
steps:
  - math: f = 4.0\ \text{cm} \qquad d_o = 6.0\ \text{cm}
    note: A converging lens, and an object beyond its focal length.
  - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
  - math: \dfrac{1}{4.0} = \dfrac{1}{6.0} + \dfrac{1}{d_i}
    note: Substitute before rearranging.
  - math: \dfrac{1}{d_i} = \dfrac{1}{4.0} - \dfrac{1}{6.0} = \dfrac{1}{12}
  - math: d_i = 12\ \text{cm}
    note: Positive, so the image is real, on the far side of the lens from the object.
  - math: m = \dfrac{d_i}{d_o} = \dfrac{12}{6.0} = 2.0
    note: The image is twice the height of the object. It is real, so it is inverted.
```

The parallel ray and the central ray, drawn from the tip of the object, cross at the point the equation found.

```figure
caption: The ray diagram, drawn from the same numbers
steps:
  - graph:
      domain: [-8, 14]
      segments:
        - from: [0, -2.5]
          to: [0, 2.5]
          label: lens
        - from: [-6, 0]
          to: [-6, 1]
          arrow: true
          label: object
        - from: [-6, 1]
          to: [0, 1]
          arrow: true
          color: a
          label: parallel ray
        - from: [0, 1]
          to: [12, -2]
          arrow: true
          color: a
        - from: [-6, 1]
          to: [12, -2]
          arrow: true
          color: b
          label: central ray
      points:
        - at: [-4, 0]
          label: F
        - at: [4, 0]
          label: F
      xticks: [-6, -4, 4, 12]
      xlabel: distance (cm)
      ylabel: height (cm)
    note: The object is $1.0\ \text{cm}$ tall, $6.0\ \text{cm}$ from the lens, outside the near focal point. The ray parallel to the axis bends through the far focal point. The ray aimed at the centre of the lens passes straight through, undeviated.
  - graph:
      domain: [-8, 14]
      segments:
        - from: [0, -2.5]
          to: [0, 2.5]
          label: lens
        - from: [-6, 0]
          to: [-6, 1]
          arrow: true
          label: object
        - from: [-6, 1]
          to: [0, 1]
          arrow: true
          color: a
          label: parallel ray
        - from: [0, 1]
          to: [12, -2]
          arrow: true
          color: a
        - from: [-6, 1]
          to: [12, -2]
          arrow: true
          color: b
          label: central ray
        - from: [12, 0]
          to: [12, -2]
          arrow: true
          label: image
      points:
        - at: [-4, 0]
          label: F
        - at: [4, 0]
          label: F
      xticks: [-6, -4, 4, 12]
      xlabel: distance (cm)
      ylabel: height (cm)
    note: The two rays cross $12\ \text{cm}$ from the lens, on the far side, the same point the equation found.
```

Beyond the focal length, a converging lens always forms a real image, inverted, on the far side of the lens from the object. Light really arrives there, so a screen at that distance shows the image. A projector works this way.

```practice
caption: object beyond the focal length
questions:
  - ask: A macro camera lens, focal length $3.0\ \text{cm}$, focuses on a huhu grub $9.0\ \text{cm}$ away. Calculate the image distance.
    grade: achieved
    working:
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
        note: The lens equation, with the object distance and the focal length both known.
      - math: \dfrac{1}{3.0} = \dfrac{1}{9.0} + \dfrac{1}{d_i}
      - math: \dfrac{1}{d_i} = \dfrac{1}{3.0} - \dfrac{1}{9.0} = \dfrac{2}{9.0}
      - math: d_i = 4.5\ \text{cm}
  - ask: A convex lens has focal length $6.0\ \text{cm}$. Find the object distance needed for a real image to form $30\ \text{cm}$ from the lens, and calculate the magnification of that image.
    grade: merit
    working:
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
      - math: \dfrac{1}{6.0} = \dfrac{1}{d_o} + \dfrac{1}{30}
        note: The image distance is given this time, so rearrange the equation for the object distance.
      - math: \dfrac{1}{d_o} = \dfrac{1}{6.0} - \dfrac{1}{30} = \dfrac{4}{30}
      - math: d_o = 7.5\ \text{cm}
      - math: m = \dfrac{d_i}{d_o} = \dfrac{30}{7.5} = 4.0
```

---

## The object inside the focal length

If the object is moved inside the focal length, the image changes from real to virtual. A jeweller examines a pounamu carving with a loupe, a small magnifying lens, of focal length $4.0\ \text{cm}$. The loupe is held $3.0\ \text{cm}$ from the stone.

```figure
caption: Finding a virtual image
steps:
  - math: f = 4.0\ \text{cm} \qquad d_o = 3.0\ \text{cm}
    note: A lens of the same focal length, with the object now inside the focal length.
  - math: \dfrac{1}{4.0} = \dfrac{1}{3.0} + \dfrac{1}{d_i}
  - math: \dfrac{1}{d_i} = \dfrac{1}{4.0} - \dfrac{1}{3.0} = -\dfrac{1}{12}
  - math: d_i = -12\ \text{cm}
    note: Negative, so the image is virtual, on the same side of the lens as the object.
  - math: m = \dfrac{d_i}{d_o} = \dfrac{-12}{3.0} = -4.0
    note: Magnitude $4.0$, four times the height of the carving. It is virtual, so it is upright.
```

With the object inside the focal length, the two rays leave the lens spreading apart, so they never meet on the far side. No light meets there, so no real image forms. To find the virtual image, trace both rays backward in straight lines to the object's side of the lens. The image is where the traced lines meet. Light appears to come from that point, but no light passes through it.

```figure
caption: The ray diagram, traced backward to the virtual image
steps:
  - graph:
      domain: [-14, 6]
      segments:
        - from: [0, -1]
          to: [0, 3.5]
          label: lens
        - from: [-3, 0]
          to: [-3, 1]
          arrow: true
          label: object
        - from: [-3, 1]
          to: [0, 1]
          arrow: true
          color: a
          label: parallel ray
        - from: [0, 1]
          to: [2, 0.5]
          arrow: true
          color: a
        - from: [0, 1]
          to: [-12, 4]
          dashed: true
          color: a
        - from: [-12, 4]
          to: [-3, 1]
          dashed: true
          color: b
        - from: [-3, 1]
          to: [2, -0.667]
          arrow: true
          color: b
          label: central ray
      points:
        - at: [-4, 0]
          label: F
        - at: [4, 0]
          label: F
      xticks: [-12, -4, -3, 4]
      xlabel: distance (cm)
      ylabel: height (cm)
    note: The object is $1.0\ \text{cm}$ tall, $3.0\ \text{cm}$ from the lens, inside the near focal point. The parallel ray still bends through the far focal point but keeps diverging past it, so its backward trace is dashed. The central ray passes through undeviated. Behind the object, where no light travels, it is dashed too.
  - graph:
      domain: [-14, 6]
      segments:
        - from: [0, -1]
          to: [0, 3.5]
          label: lens
        - from: [-3, 0]
          to: [-3, 1]
          arrow: true
          label: object
        - from: [-3, 1]
          to: [0, 1]
          arrow: true
          color: a
          label: parallel ray
        - from: [0, 1]
          to: [2, 0.5]
          arrow: true
          color: a
        - from: [0, 1]
          to: [-12, 4]
          dashed: true
          color: a
        - from: [-12, 4]
          to: [-3, 1]
          dashed: true
          color: b
        - from: [-3, 1]
          to: [2, -0.667]
          arrow: true
          color: b
          label: central ray
        - from: [-12, 0]
          to: [-12, 4]
          dashed: true
          label: image
      points:
        - at: [-4, 0]
          label: F
        - at: [4, 0]
          label: F
      xticks: [-12, -4, -3, 4]
      xlabel: distance (cm)
      ylabel: height (cm)
    note: The two dashed lines cross $12\ \text{cm}$ from the lens, on the object's side, the same point the equation found.
```

Inside the focal length, a converging lens always forms a virtual image, upright and enlarged, on the same side of the lens as the object. A magnifying glass works this way.

```practice
caption: object inside the focal length
questions:
  - ask: A magnifying glass of focal length $5.0\ \text{cm}$ is held $3.0\ \text{cm}$ from a two-dollar coin. Calculate the image distance.
    grade: achieved
    working:
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
      - math: \dfrac{1}{5.0} = \dfrac{1}{3.0} + \dfrac{1}{d_i}
      - math: \dfrac{1}{d_i} = \dfrac{1}{5.0} - \dfrac{1}{3.0} = -\dfrac{2}{15}
      - math: d_i = -7.5\ \text{cm}
  - ask: For the same magnifying glass and coin, calculate the magnification, and describe the image formed.
    grade: merit
    working:
      - math: m = \dfrac{d_i}{d_o} = \dfrac{-7.5}{3.0} = -2.5
      - note: Magnitude $2.5$. The image is virtual, upright, and enlarged.
```

---

## Diverging lenses

A concave lens spreads parallel rays apart. Its focal point is on the side the light comes from, so its focal length is negative in the lens equation. A data projector uses a concave lens of focal length $6.0\ \text{cm}$. An object $3.0\ \text{cm}$ tall is $3.0\ \text{cm}$ from the lens.

```figure
caption: Finding the image through a diverging lens
steps:
  - math: f = -6.0\ \text{cm} \qquad d_o = 3.0\ \text{cm}
    note: A diverging lens takes a negative focal length.
  - math: \dfrac{1}{-6.0} = \dfrac{1}{3.0} + \dfrac{1}{d_i}
  - math: \dfrac{1}{d_i} = -\dfrac{1}{6.0} - \dfrac{1}{3.0} = -\dfrac{1}{2.0}
  - math: d_i = -2.0\ \text{cm}
    note: Negative, so the image is virtual, on the same side as the object.
  - math: m = \dfrac{d_i}{d_o} = \dfrac{-2.0}{3.0} = -0.67
    note: Magnitude $0.67$. The image is two-thirds the height of the object. It is virtual, so it is upright.
```

The negative image distance does not depend on the object distance. With a negative focal length, the lens equation gives a negative image distance every time.

```figure
caption: Why a diverging lens never forms a real image
steps:
  - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
    note: A diverging lens has a negative focal length, so write $f = -|f|$.
  - math: \dfrac{1}{d_i} = -\dfrac{1}{|f|} - \dfrac{1}{d_o}
    note: Both terms on the right are negative, whatever the object distance $d_o$ is.
  - math: d_i < 0
    note: The image distance is negative every time. A diverging lens never forms a real image, however far away the object is.
```

```figure
caption: The ray diagram
steps:
  - graph:
      domain: [-8, 6]
      segments:
        - from: [0, -1]
          to: [0, 4.5]
          label: lens
        - from: [-3, 0]
          to: [-3, 3]
          arrow: true
          label: object
        - from: [-3, 3]
          to: [0, 3]
          arrow: true
          color: a
          label: parallel ray
        - from: [0, 3]
          to: [2, 4]
          arrow: true
          color: a
        - from: [0, 3]
          to: [-6, 0]
          dashed: true
          color: a
        - from: [-3, 3]
          to: [2, -2]
          arrow: true
          color: b
          label: central ray
      points:
        - at: [-6, 0]
          label: F
        - at: [6, 0]
          label: F
      xticks: [-6, -3, -2, 6]
      xlabel: distance (cm)
      ylabel: height (cm)
    note: The object is $3.0\ \text{cm}$ tall, $3.0\ \text{cm}$ from the lens. The parallel ray leaves the lens as if it had come from the near focal point, so its backward trace is dashed. The central ray passes through undeviated, and crosses the dashed trace on the way.
  - graph:
      domain: [-8, 6]
      segments:
        - from: [0, -1]
          to: [0, 4.5]
          label: lens
        - from: [-3, 0]
          to: [-3, 3]
          arrow: true
          label: object
        - from: [-3, 3]
          to: [0, 3]
          arrow: true
          color: a
          label: parallel ray
        - from: [0, 3]
          to: [2, 4]
          arrow: true
          color: a
        - from: [0, 3]
          to: [-6, 0]
          dashed: true
          color: a
        - from: [-3, 3]
          to: [2, -2]
          arrow: true
          color: b
          label: central ray
        - from: [-2, 0]
          to: [-2, 2]
          dashed: true
          label: image
      points:
        - at: [-6, 0]
          label: F
        - at: [6, 0]
          label: F
      xticks: [-6, -3, -2, 6]
      xlabel: distance (cm)
      ylabel: height (cm)
    note: The central ray and the dashed backward trace cross $2.0\ \text{cm}$ from the lens, closer than the object, the same point the equation found.
```

A diverging lens always forms a virtual image, upright and diminished, whatever the object distance. The peephole in a front door and the wide-angle lens on a dashcam both use a diverging lens for this reason.

```practice
caption: diverging lenses
questions:
  - ask: A peephole in a front door uses a concave lens of focal length $5.0\ \text{cm}$ to view a visitor standing $20\ \text{cm}$ away. Calculate the image distance.
    grade: achieved
    working:
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
      - math: \dfrac{1}{-5.0} = \dfrac{1}{20} + \dfrac{1}{d_i}
      - math: \dfrac{1}{d_i} = -\dfrac{1}{5.0} - \dfrac{1}{20} = -\dfrac{1}{4.0}
      - math: d_i = -4.0\ \text{cm}
  - ask: A dashcam's wide-angle lens acts as a diverging lens of focal length $6.0\ \text{cm}$, viewing the dashboard $18\ \text{cm}$ away. Calculate the magnification of the image, and describe the image formed.
    grade: merit
    working:
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
      - math: \dfrac{1}{-6.0} = \dfrac{1}{18} + \dfrac{1}{d_i}
        note: The lens is diverging, so the focal length is substituted as negative.
      - math: \dfrac{1}{d_i} = -\dfrac{1}{6.0} - \dfrac{1}{18} = -\dfrac{2}{9.0}
      - math: d_i = -4.5\ \text{cm}
      - math: m = \dfrac{d_i}{d_o} = \dfrac{-4.5}{18} = -0.25
      - note: Magnitude $0.25$. The image is virtual, upright, and diminished.
  - ask: A data projector uses a concave lens of focal length $4.0\ \text{cm}$, with an object $12\ \text{cm}$ from the lens. Calculate the magnification of the image, and fully describe the image formed.
    grade: excellence
    from: "2025"
    working:
      - math: f = -4.0\ \text{cm}
        note: The lens is concave, so the focal length is negative before it is substituted.
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
      - math: \dfrac{1}{-4.0} = \dfrac{1}{12} + \dfrac{1}{d_i}
      - math: \dfrac{1}{d_i} = -\dfrac{1}{4.0} - \dfrac{1}{12} = -\dfrac{1}{3.0}
      - math: d_i = -3.0\ \text{cm}
      - math: m = \dfrac{d_i}{d_o} = \dfrac{-3.0}{12} = -0.25
      - note: Magnitude $0.25$. The image is virtual, upright, and diminished.
```

---

## The Newtonian form

The resource sheet prints a second form of the lens equation. It measures distances from the focal points instead of from the lens. The distance $s_o$ is measured from the object to the focal point on the object's side of the lens. The distance $s_i$ is measured from the image to the focal point on the image's side. Each is the distance from the lens with one focal length taken off, so $d_o = f + s_o$ and $d_i = f + s_i$. Then
$$s_i s_o = f^2 \qquad m = \dfrac{f}{s_o} = \dfrac{s_i}{f}.$$
This is not a different fact about the lens. It gives the same image and the same magnification, measured from a different starting point. For the projector from the first case, the two forms agree.

```figure
caption: The two forms compared
steps:
  - math: |
      \begin{array}{ll}
      \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i} & s_i s_o = f^2 \\[10pt]
      \dfrac{1}{4.0} = \dfrac{1}{6.0} + \dfrac{1}{d_i} & s_o = d_o - f = 6.0 - 4.0 = 2.0\ \text{cm} \\[10pt]
      d_i = 12\ \text{cm} & s_i = \dfrac{f^2}{s_o} = \dfrac{16}{2.0} = 8.0\ \text{cm} \\[10pt]
      m = \dfrac{d_i}{d_o} = 2.0 & d_i = f + s_i = 4.0 + 8.0 = 12\ \text{cm}
      \end{array}
    note: $s_i$ is measured from the focal point, so add $f$ to it to get the distance $d_i$ from the lens. The magnification agrees too, $\dfrac{f}{s_o} = \dfrac{4.0}{2.0} = 2.0$.
```

A question that gives distances from the focal point is answered fastest in this form. Add the focal length, $d_i = f + s_i$, only at the end, and only if the question asks for the distance from the lens.

```practice
caption: the Newtonian form
questions:
  - ask: An object sits $4.0\ \text{cm}$ beyond the focal point of a converging lens with focal length $8.0\ \text{cm}$. Calculate $s_i$.
    grade: achieved
    working:
      - math: s_i = \dfrac{f^2}{s_o} = \dfrac{64}{4.0}
      - math: s_i = 16\ \text{cm}
  - ask: For the same lens and object, calculate the magnification, then find the object distance and the image distance, both measured from the lens.
    grade: merit
    working:
      - math: m = \dfrac{f}{s_o} = \dfrac{8.0}{4.0} = 2.0
      - math: d_o = s_o + f = 4.0 + 8.0 = 12\ \text{cm}
      - math: d_i = f + s_i = 8.0 + 16 = 24\ \text{cm}
        note: Add the focal length to each Newtonian distance to recover the distances from the lens.
```

---

## Practice

```practice
questions:
  - ask: A pair of glasses uses a thin lens. Another, otherwise identical, uses a noticeably thicker lens of the same shape. State how their focal lengths compare, and explain why.
    grade: achieved
    from: "2023"
    working:
      - note: The thin lens has the longer focal length.
      - note: The thicker lens is more strongly curved, so it bends light more sharply and brings it to a focus closer to the lens.
  - ask: A camera lens, focal length $5.0\ \text{cm}$, focuses on a kiwifruit flower $7.5\ \text{cm}$ away. Calculate the image distance.
    grade: achieved
    working:
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
      - math: \dfrac{1}{5.0} = \dfrac{1}{7.5} + \dfrac{1}{d_i}
      - math: \dfrac{1}{d_i} = \dfrac{1}{5.0} - \dfrac{1}{7.5} = \dfrac{1}{15}
      - math: d_i = 15\ \text{cm}
  - ask: A converging lens forms an image with $d_i = -18\ \text{cm}$. State whether the image is real or virtual, and whether it is upright or inverted, giving a reason for each.
    grade: achieved
    working:
      - note: Negative, so the image is virtual.
      - note: A virtual image from a single lens is always upright.
  - ask: A candle's image is projected onto a screen by a convex lens. State the property of the image that allows it to be projected onto a screen, and explain why.
    grade: achieved
    from: "2024"
    working:
      - note: The image is real.
      - note: The rays from each point of the candle actually converge on the far side of the lens, so light arrives at the image. A screen placed there catches it.
  - ask: A pair of glasses prescribed for short sight uses a concave lens of focal length $8.0\ \text{cm}$. Held $24\ \text{cm}$ from a page, calculate the magnification of the image formed, and describe the image.
    grade: merit
    working:
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
      - math: \dfrac{1}{-8.0} = \dfrac{1}{24} + \dfrac{1}{d_i}
        note: The lens is concave, so the focal length is substituted as negative.
      - math: \dfrac{1}{d_i} = -\dfrac{1}{8.0} - \dfrac{1}{24} = -\dfrac{1}{6.0}
      - math: d_i = -6.0\ \text{cm}
      - math: m = \dfrac{d_i}{d_o} = \dfrac{-6.0}{24} = -0.25
      - note: Magnitude $0.25$. The image is virtual, upright, and diminished.
  - ask: A concave lens forms an image of an object placed in front of it. Fully describe the nature of the image, and explain why a concave lens cannot form any other kind of image, whatever the object distance.
    grade: merit
    from: "2025"
    working:
      - note: Virtual, upright, and diminished.
      - math: \dfrac{1}{d_i} = \dfrac{1}{f} - \dfrac{1}{d_o}
        note: A concave lens has a negative focal length, so both terms on the right are negative for every object distance.
      - note: The image distance is therefore always negative. The image is always virtual, and a virtual image is always upright and, for a diverging lens, always smaller than the object.
  - ask: A candle in front of a convex lens forms a real, inverted, diminished image on a screen. Explain how moving the candle could produce a larger image that is still able to be projected on the screen.
    grade: merit
    from: "2024"
    working:
      - note: The image stays real, and so can be projected, only while the object is beyond the focal length.
      - note: Moving the object closer to the lens, while keeping it beyond the focal length, increases the image distance $d_i$.
      - note: A larger $d_i$ with the same $d_o$ gives a larger magnification, $m = d_i / d_o$, so the image grows without becoming virtual.
  - ask: A convex lens in a projector, focal length $14\ \text{cm}$, forms a real image twice as big as the object. Calculate the object distance.
    grade: excellence
    from: "2025"
    working:
      - math: d_i = 2d_o
        note: A real image twice the size of the object means the magnification is $2.0$.
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{2d_o}
        note: Substitute $d_i = 2d_o$, so the only unknown left is $d_o$.
      - math: \dfrac{1}{f} = \dfrac{3}{2d_o} \qquad d_o = 1.5f
      - math: d_o = 1.5 \times 14 = 21\ \text{cm}
  - ask: A converging lens forms an image, magnification $3.0$, of an object standing $3.0\ \text{cm}$ beyond its focal point. Calculate the focal length, then find the object distance and the image distance, both measured from the lens.
    grade: excellence
    working:
      - math: f = m \times s_o = 3.0 \times 3.0 = 9.0\ \text{cm}
        note: The object's distance beyond the focal point is the Newtonian $s_o$, so $m = \dfrac{f}{s_o}$ rearranges to give the focal length.
      - math: d_o = s_o + f = 3.0 + 9.0 = 12\ \text{cm}
      - math: s_i = \dfrac{f^2}{s_o} = \dfrac{81}{3.0} = 27\ \text{cm}
      - math: d_i = f + s_i = 9.0 + 27 = 36\ \text{cm}
        note: The image distance from the lens follows the same shift, on the far side.
```

---

## Summary

A lens uses the same equation, magnification and sign convention as the mirror in B3: a positive focal length for a converging lens, a negative focal length for a diverging lens, and a negative image distance wherever the image is virtual. Only the ray diagram changes from a mirror. A parallel ray bends through a focal point, or as if it had come from one. A central ray passes straight through, undeviated. Two of the three principal rays fix any image.

Three cases cover every lens in the examination. Beyond the focal length, a converging lens forms a real, inverted image on the far side. Inside the focal length, the same lens forms a virtual, upright, enlarged image on the near side. This is the magnifying glass. A diverging lens forms a virtual, upright, diminished image every time, whatever the object distance, because both terms in $\dfrac{1}{d_i}$ stay negative. The Newtonian form, $s_i s_o = f^2$, is the same relationship measured from the focal point instead of the lens.

This closes the standard. The equations, the sign convention and the ray diagrams are now complete for both mirrors and lenses. Module A gives the explanations behind them: what a wave is, what it does at a boundary, and how two waves add. From here the preparation is past papers, sat under timed conditions and marked against the schedule for the same year.
