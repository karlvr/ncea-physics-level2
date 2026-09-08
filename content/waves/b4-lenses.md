# B4—Lenses

---

A lens bends light by refraction at a curved surface instead of reflecting it from one, but the image it forms answers to the same two ideas B3 used for a mirror: a focal length that says how strongly the device bends light, and an equation that turns an object distance into an image distance. Nothing about that equation, its magnification, or its sign convention is new here — only the device, and the pair of rays that locate an image through it.

This is the standard's last lesson. Three cases cover everything a lens can do: a converging lens with the object beyond its focal length, the same lens with the object inside it, and a diverging lens, which behaves the same way whatever the object distance is.

---

## Two kinds of lens

A lens thicker through the middle than at its edges — convex — bends parallel rays together, to a real focal point on the far side from the object: this is a **converging lens**. A lens thinner through the middle — concave — spreads parallel rays apart, so they only appear to have come from a focal point on the near side: this is a **diverging lens**. A lens curved more sharply bends light more strongly and has a shorter focal length; a flatter lens of the same shape bends it more gently, with a longer one.

The naming runs the opposite way from a mirror's — a mirror that curves inward, concave, is the converging one, while a lens that bulges outward in the middle, convex, is the converging one here. The sign convention follows the behaviour, not the name, so it carries over from B3 unchanged: the object distance $d_o$ is always positive; the image distance $d_i$ is positive for a real image and negative for a virtual one; the focal length $f$ is positive for a converging lens and negative for a diverging one. The equations are B3's own,
$$\dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i} \qquad m = \dfrac{d_i}{d_o} = \dfrac{h_i}{h_o}.$$
The sign of $m$ always matches $d_i$'s, and orientation follows from real or virtual, as with a mirror: a real image is always inverted, a virtual image always upright, for a single lens as much as for a single mirror — the sign of $d_i$ already says which, before a height is ever calculated.

An image forms where two rays leaving the same point on the object meet again, and three rays are simple enough to trace by eye: one parallel to the axis, which a converging lens bends through the focal point on the far side and a diverging lens bends as if it had come from the focal point on the near side; one aimed at the centre of the lens, which passes through undeviated; and one through the near focal point of a converging lens, or aimed at the far focal point of a diverging lens, which the lens bends parallel to the axis. Any two of the three fix the image, and every diagram below uses the same two: the parallel ray and the central ray.

Every ray here continues through the lens and onward — nothing returns the way it came, which is exactly where a lens diagram differs from B3's mirror diagrams. The 2024 report puts candidates who *could draw ray diagrams for lenses and mirrors correctly and not mix up the two* on its Merit list; the mixing it describes is drawing a lens's rays bouncing back, or a mirror's passing through.

---

## The object outside the focal length

A convex lens in a slide projector, focal length $4.0\ \text{cm}$, projects a slide standing $6.0\ \text{cm}$ from it — beyond the focal length. The lens equation locates the image the same way B3's mirror equation did.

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
    note: Positive, so the image is real — on the far side of the lens from the object.
  - math: m = \dfrac{d_i}{d_o} = \dfrac{12}{6.0} = 2.0
    note: The image stands twice the height of the object, and — real — it is inverted.
```

The parallel ray and the central ray, drawn from the object's own tip, cross exactly where that arithmetic says they should.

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
    note: The object stands $1.0\ \text{cm}$ tall, $6.0\ \text{cm}$ from the lens, outside the near focal point. The ray parallel to the axis bends through the far focal point; the ray aimed at the lens's centre passes straight through, undeviated.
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
    note: The two rays cross $12\ \text{cm}$ from the lens, on the far side — the same point the equation found.
```

Beyond the focal length, a converging lens always forms a real image, inverted, on the far side of the lens from the object.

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
        note: The image distance is given this time, so the equation rearranges for the object distance instead.
      - math: \dfrac{1}{d_o} = \dfrac{1}{6.0} - \dfrac{1}{30} = \dfrac{4}{30}
      - math: d_o = 7.5\ \text{cm}
      - math: m = \dfrac{d_i}{d_o} = \dfrac{30}{7.5} = 4.0
```

---

## The object inside the focal length

Move the object inside the focal length, and the image changes kind entirely. A jeweller examines a pounamu carving with a loupe of focal length $4.0\ \text{cm}$, held $3.0\ \text{cm}$ from the stone.

```figure
caption: Finding a virtual image
steps:
  - math: f = 4.0\ \text{cm} \qquad d_o = 3.0\ \text{cm}
    note: A lens of the same focal length, with the object now inside it.
  - math: \dfrac{1}{4.0} = \dfrac{1}{3.0} + \dfrac{1}{d_i}
  - math: \dfrac{1}{d_i} = \dfrac{1}{4.0} - \dfrac{1}{3.0} = -\dfrac{1}{12}
  - math: d_i = -12\ \text{cm}
    note: Negative, so the image is virtual — on the same side of the lens as the object.
  - math: m = \dfrac{d_i}{d_o} = \dfrac{-12}{3.0} = -4.0
    note: Magnitude $4.0$ — four times the height of the carving, and, being virtual, upright.
```

Inside the focal length, the parallel ray leaves the lens still diverging, never crossing the central ray on the far side at all. Both rays have to be traced backward, as if the light had travelled in a straight line the whole way, to find where they meet.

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
    note: The object stands $1.0\ \text{cm}$ tall, $3.0\ \text{cm}$ from the lens, inside the near focal point. The parallel ray still bends through the far focal point but keeps diverging past it, so its backward trace is dashed; the central ray passes through undeviated, and behind the object — where no light actually travels — it is dashed too.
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
    note: The two dashed lines cross $12\ \text{cm}$ from the lens, on the object's own side — the same point the equation found.
```

Inside the focal length, a converging lens always forms a virtual image, upright and enlarged, on the same side as the object — the magnifying glass.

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
      - note: Magnitude $2.5$ — virtual, upright, and enlarged.
```

---

## Diverging lenses

A concave lens spreads parallel rays apart rather than bringing them together, so its focal length is negative in the same equation. A data projector's concave lens, focal length $6.0\ \text{cm}$, sits $3.0\ \text{cm}$ from an object $3.0\ \text{cm}$ tall.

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
    note: Magnitude $0.67$ — the image stands two-thirds the height of the object, and, being virtual, upright.
```

The negative image distance is not particular to this object — with a negative focal length, the equation's algebra allows no other kind:

```figure
caption: Why a diverging lens never forms a real image
steps:
  - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
    note: A diverging lens carries $f = -|f|$, by the convention above.
  - math: \dfrac{1}{d_i} = -\dfrac{1}{|f|} - \dfrac{1}{d_o}
    note: Both terms on the right are negative, whatever the object distance $d_o$ is.
  - math: d_i < 0
    note: The image distance comes out negative every time — a diverging lens never forms a real image, however far away the object stands.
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
    note: The object stands $3.0\ \text{cm}$ tall, $3.0\ \text{cm}$ from the lens. The parallel ray leaves the lens as if it had come from the near focal point, so its backward trace is dashed; the central ray passes through undeviated, crossing the dashed trace on the way.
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
    note: The central ray and the dashed backward trace cross $2.0\ \text{cm}$ from the lens, closer in than the object — the same point the equation found.
```

A diverging lens always forms a virtual image, upright and diminished, whatever the object distance — the peephole in a front door and the wide-angle lens on a dashcam both rely on exactly this.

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
      - note: Magnitude $0.25$ — virtual, upright, and diminished.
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
      - note: Magnitude $0.25$ — virtual, upright, and diminished.
```

---

## The Newtonian form

The resource sheet carries a second form of the same relationship, built on distances measured from the focal point rather than from the lens: $s_o$ is how far the object stands beyond the focal point, $s_i$ how far the image stands beyond the focal point on the other side, and
$$s_i s_o = f^2 \qquad m = \dfrac{f}{s_o} = \dfrac{s_i}{f}.$$
It is not a different fact about the lens — the same image, the same magnification — only a different zero point to measure from. Worked on the projector from the first case above, the two forms agree.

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
    note: $s_o$ and $s_i$ measure from the focal point, so $d_i$ is recovered by shifting $s_i$ out by $f$. The magnification agrees too, $\dfrac{f}{s_o} = \dfrac{4.0}{2.0} = 2.0$.
```

A question built around distances from the focal point is answered fastest in this form directly, converting back to $d_i = f + s_i$ only at the end.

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
        note: Shifting each Newtonian distance out by the focal length recovers the distances from the lens itself.
```

---

## Practice

```practice
questions:
  - ask: A pair of glasses uses a thin lens; another, otherwise identical, uses a noticeably thicker lens of the same shape. State how their focal lengths compare, and explain why.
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
  - ask: A pair of glasses prescribed for short sight uses a concave lens of focal length $8.0\ \text{cm}$. Held $24\ \text{cm}$ from a page, calculate the magnification of the image formed, and describe the image.
    grade: merit
    working:
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
      - math: \dfrac{1}{-8.0} = \dfrac{1}{24} + \dfrac{1}{d_i}
        note: The lens is concave, so the focal length is substituted as negative.
      - math: \dfrac{1}{d_i} = -\dfrac{1}{8.0} - \dfrac{1}{24} = -\dfrac{1}{6.0}
      - math: d_i = -6.0\ \text{cm}
      - math: m = \dfrac{d_i}{d_o} = \dfrac{-6.0}{24} = -0.25
      - note: Magnitude $0.25$ — virtual, upright, and diminished.
  - ask: A candle in front of a convex lens forms a real, inverted, diminished image on a screen. Explain how moving the candle could produce a larger image that is still able to be projected on the screen.
    grade: merit
    from: "2024"
    working:
      - note: The image stays real, and so able to be projected, only while the object remains beyond the focal length.
      - note: Moving the object closer to the lens, while keeping it beyond the focal length, increases the image distance $d_i$.
      - note: A larger $d_i$ with the same $d_o$ gives a larger magnification, $m = d_i / d_o$, so the image grows without becoming virtual.
  - ask: A convex lens in a projector, focal length $14\ \text{cm}$, forms a real image twice as big as the object. Calculate the object distance.
    grade: excellence
    from: "2025"
    working:
      - math: d_i = 2d_o
        note: A real image twice the size of the object means the magnification is $2.0$.
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{2d_o}
        note: Substitute $d_i = 2d_o$, so the only unknown left is $d_o$ itself.
      - math: \dfrac{1}{f} = \dfrac{3}{2d_o} \qquad d_o = 1.5f
      - math: d_o = 1.5 \times 14 = 21\ \text{cm}
  - ask: A converging lens forms an image, magnification $3.0$, of an object standing $3.0\ \text{cm}$ beyond its focal point. Calculate the focal length, then find the object distance and the image distance, both measured from the lens.
    grade: excellence
    working:
      - math: f = m \times s_o = 3.0 \times 3.0 = 9.0\ \text{cm}
        note: The object's distance beyond the focal point is the Newtonian $s_o$, so $m = \dfrac{f}{s_o}$ rearranges to give the focal length directly.
      - math: d_o = s_o + f = 3.0 + 9.0 = 12\ \text{cm}
      - math: s_i = \dfrac{f^2}{s_o} = \dfrac{81}{3.0} = 27\ \text{cm}
      - math: d_i = f + s_i = 9.0 + 27 = 36\ \text{cm}
        note: The image distance from the lens follows the same shift, on the far side.
```

---

## Summary

A lens uses B3's own equation, magnification, and sign convention — a positive focal length for the converging case, a negative one for the diverging case, and an image distance negative wherever the image is virtual. What changes from a mirror is only the ray construction: a parallel ray bent through, or as if from, a focal point, and a central ray passing straight through undeviated, with two of the three principal rays enough to fix any image.

Three cases cover every lens in the examination. Beyond the focal length, a converging lens forms a real, inverted image on the far side. Inside the focal length, the same lens forms a virtual, upright, enlarged image on the near side — the magnifying glass. A diverging lens forms a virtual, upright, diminished image every time, whatever the object distance, because both terms building $\dfrac{1}{d_i}$ stay negative regardless. The Newtonian form, $s_i s_o = f^2$, is the same relationship measured from the focal point instead of the lens, and answers exactly the same question a different way.

This closes the standard. The equations, the sign convention, and the ray diagrams are now complete across both mirrors and lenses, and everything from Module A carries into how they are explained — what a wave is, how it behaves at a boundary, how it interferes. From here the preparation is past papers, sat under timed conditions and marked against the schedule for the same year.
