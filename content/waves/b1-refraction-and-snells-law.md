# B1—Refraction and Snell's law

---

A2 showed what happens to a wave crossing a boundary between two media: its speed changes, its wavelength changes to match, and its frequency does not change at all. It showed this with sketches — a ray kinked at the surface of a pool, a wave slowing and bunching up as water shoals — without putting a number on any of it. This lesson supplies the numbers. The refractive index $n$ measures how much a medium slows a wave down, and Snell's law turns that measurement into the exact angle a ray takes crossing a boundary, along with the speed and wavelength it carries into the new medium.

---

## Refractive index

The **refractive index** $n$ of a medium says how much it slows a wave down, compared against a reference medium — usually air, which for these questions is close enough to a vacuum to share its value, $n = 1.00$. A larger refractive index means a slower wave: water has a refractive index of $1.33$, window glass around $1.5$, diamond $2.42$ — each a slower medium for light than the last. A medium with the larger refractive index of a pair is called **optically denser**, whatever its physical density.

An explanation built on the refractive index states this comparison directly: the principle is what a refractive index measures, and the answer applies it to the two media named.

```practice
caption: what refractive index means
questions:
  - ask: A sheet of acrylic has a refractive index of $1.4$. Explain what this means, in terms of the speed of light in the acrylic compared to air.
    grade: achieved
    from: "2025"
    working:
      - math: n_{acrylic} = 1.4
        note: A refractive index greater than air's means the wave travels more slowly in the medium than it does in air.
      - note: Light travels more slowly in the acrylic than it does in air.
  - ask: Explain why a medium with a refractive index of $2.4$ is described as optically denser than a medium with a refractive index of $1.5$.
    grade: achieved
    working:
      - note: The larger refractive index means the slower wave speed.
      - note: Light travels more slowly in the medium of index $2.4$ than in the medium of index $1.5$ — optically denser names the slower medium, independent of the two materials' physical densities.
```

The refractive index is a comparison between two media. Snell's law is what that comparison buys: an exact angle, wherever the boundary is met.

---

## Snell's law

The angle a ray makes with a boundary is always measured from the **normal** — the line perpendicular to the boundary at the point the ray crosses it, not from the boundary itself. Snell's law relates the refractive indices of the two media to the angles either side of the normal:

```figure
caption: Snell's law
steps:
  - math: n_1 \sin\theta_1 = n_2 \sin\theta_2
    note: $\theta_1$ and $\theta_2$ are measured from the normal. The subscripts label the same medium on both sides of the equation — whichever medium is called $1$ carries its angle and its refractive index together.
```

```figure
caption: Entering a denser medium
steps:
  - graph:
      domain: [-1, 5]
      segments:
        - from: [-1, 0]
          to: [5, 0]
          label: boundary
        - from: [2, -2.4]
          to: [2, 2.4]
          dashed: true
          label: normal
        - from: [0.2, 2.4]
          to: [2, 0]
          arrow: true
          label: incident ray
    note: A ray travels through a medium and meets the boundary of a denser medium.
  - graph:
      domain: [-1, 5]
      segments:
        - from: [-1, 0]
          to: [5, 0]
          label: boundary
        - from: [2, -2.4]
          to: [2, 2.4]
          dashed: true
          label: normal
        - from: [0.2, 2.4]
          to: [2, 0]
          arrow: true
          label: incident ray
        - from: [2, 0]
          to: [2.9, -2.3]
          arrow: true
          label: refracted ray
    note: Entering the denser medium the wave slows, and the ray bends toward the normal — the refracted ray sits at a smaller angle from the normal than the incident ray does.
```

```figure
caption: Leaving a denser medium
steps:
  - graph:
      domain: [-1, 5]
      segments:
        - from: [-1, 0]
          to: [5, 0]
          label: boundary
        - from: [2, -2.4]
          to: [2, 2.4]
          dashed: true
          label: normal
        - from: [1.5, 2.4]
          to: [2, 0]
          arrow: true
          label: incident ray
    note: A ray travels through a denser medium and meets the boundary of a less dense one.
  - graph:
      domain: [-1, 5]
      segments:
        - from: [-1, 0]
          to: [5, 0]
          label: boundary
        - from: [2, -2.4]
          to: [2, 2.4]
          dashed: true
          label: normal
        - from: [1.5, 2.4]
          to: [2, 0]
          arrow: true
          label: incident ray
        - from: [2, 0]
          to: [3.4, -2.0]
          arrow: true
          label: refracted ray
    note: Leaving the denser medium the wave speeds up, and the ray bends away from the normal — the refracted ray sits at a larger angle from the normal than the incident ray does.
```

Snell's law gives the reason. If the second medium is denser, $n_2$ is larger, so $\sin\theta_2$ has to be smaller than $\sin\theta_1$ for the equation to stay balanced — the ray bends toward the normal. Leaving a denser medium, $n_2$ is smaller, and $\sin\theta_2$ grows — the ray bends away. Both are the same equation, read for whichever side has the larger index.

```figure
caption: Finding the angle of refraction
steps:
  - math: n_1 = 1.00 \qquad n_2 = 1.50 \qquad \theta_1 = 40°
    note: Light in air strikes a sheet of glass at $40°$ from the normal.
  - math: n_1 \sin\theta_1 = n_2 \sin\theta_2
  - math: 1.00 \times \sin 40° = 1.50 \times \sin\theta_2
    note: Substitute before rearranging.
  - math: \sin\theta_2 = \dfrac{1.00 \times 0.643}{1.50} = 0.428
  - math: \theta_2 = 25°
    note: Smaller than the angle of incidence, as expected entering the denser medium.
```

```practice
caption: applying Snell's law
questions:
  - ask: Light travelling in air strikes the surface of a pool at $50°$ from the normal. Calculate the angle of refraction in the water, which has a refractive index of $1.33$.
    grade: achieved
    working:
      - math: n_1 \sin\theta_1 = n_2 \sin\theta_2
      - math: 1.00 \times \sin 50° = 1.33 \times \sin\theta_2
      - math: \sin\theta_2 = \dfrac{0.766}{1.33} = 0.576
      - math: \theta_2 = 35°
  - ask: A ray of light passes from a sheet of glass ($n = 1.50$) into air. State whether the ray bends toward or away from the normal, and explain why.
    grade: merit
    working:
      - note: Leaving glass for air, the wave speeds up — the change in speed is what bends the ray.
      - note: The ray bends away from the normal — a larger speed in the second medium means a larger $\sin\theta_2$, and so a larger angle, by Snell's law.
  - ask: A ray of light in air strikes a block of an unknown material at $55°$ from the normal and refracts to $30°$. Find the refractive index of the material.
    grade: merit
    working:
      - math: n_1 \sin\theta_1 = n_2 \sin\theta_2
      - math: 1.00 \times \sin 55° = n_2 \times \sin 30°
        note: The unknown sits on the side with the smaller angle, so the equation has to be rearranged rather than read straight off.
      - math: n_2 = \dfrac{0.819}{0.500} = 1.64
```

Snell's law fixes the angle exactly. The speed and the wavelength a ray carries into the new medium follow from the same refractive indices, by a second relationship.

---

## Speed and wavelength across a boundary

The resource sheet gives a second relationship alongside Snell's law, tying the same two refractive indices to the speed and the wavelength either side of the boundary. The refractive index ratio and the speed ratio run opposite ways. Matching the subscripts straight across — $n_1/n_2 = v_1/v_2$ — is the standard error: the medium with the larger refractive index has the smaller speed, so the ratio has to flip, $n_1/n_2 = v_2/v_1$. The wavelength ratio follows the speed ratio exactly, because frequency never changes at a boundary and $v = f\lambda$: a slower wave has a shorter wavelength at the same frequency.

```figure
caption: The ratio form
steps:
  - math: \dfrac{n_1}{n_2} = \dfrac{v_2}{v_1} = \dfrac{\lambda_2}{\lambda_1}
    note: The refractive index ratio and the speed ratio cross — medium $1$ over medium $2$ on the left, medium $2$ over medium $1$ on the right.
```

```figure
caption: Finding a speed from a refractive index
steps:
  - math: n_{air} = 1.00 \qquad n_{pounamu} = 1.60 \qquad v_{air} = 3.00 \times 10^8\ \text{m s}^{-1}
    note: Nephrite pounamu has a refractive index of about $1.60$.
  - math: \dfrac{n_{pounamu}}{n_{air}} = \dfrac{v_{air}}{v_{pounamu}}
    note: The subscripts cross — the larger refractive index sits over the smaller speed.
  - math: \dfrac{1.60}{1.00} = \dfrac{3.00 \times 10^8}{v_{pounamu}}
  - math: v_{pounamu} = \dfrac{3.00 \times 10^8}{1.60} = 1.88 \times 10^8\ \text{m s}^{-1}
```

```practice
caption: speed and wavelength across a boundary
questions:
  - ask: Light travels from air into a block of quartz with a refractive index of $1.46$. Find the speed of light in the quartz, given the speed of light in air is $3.00 \times 10^8\ \text{m s}^{-1}$.
    grade: achieved
    working:
      - math: \dfrac{n_{quartz}}{n_{air}} = \dfrac{v_{air}}{v_{quartz}}
      - math: \dfrac{1.46}{1.00} = \dfrac{3.00 \times 10^8}{v_{quartz}}
      - math: v_{quartz} = 2.05 \times 10^8\ \text{m s}^{-1}
  - ask: Red light with a wavelength of $6.50 \times 10^{-7}\ \text{m}$ in air enters a sheet of glass with a refractive index of $1.50$. Find its wavelength in the glass.
    grade: merit
    working:
      - math: \dfrac{n_{glass}}{n_{air}} = \dfrac{\lambda_{air}}{\lambda_{glass}}
        note: The wavelength ratio crosses the same way the speed ratio does.
      - math: \dfrac{1.50}{1.00} = \dfrac{6.50 \times 10^{-7}}{\lambda_{glass}}
      - math: \lambda_{glass} = 4.33 \times 10^{-7}\ \text{m}
  - ask: A sheet of acrylic has a refractive index of $1.4$. Find the speed of light in the acrylic, and use it to explain why the acrylic refracts light entering it from air.
    grade: merit
    working:
      - math: \dfrac{n_{acrylic}}{n_{air}} = \dfrac{v_{air}}{v_{acrylic}}
      - math: \dfrac{1.4}{1.00} = \dfrac{3.00 \times 10^8}{v_{acrylic}}
      - math: v_{acrylic} = 2.1 \times 10^8\ \text{m s}^{-1}
      - note: The light slows on entering the acrylic, and the change of speed at the boundary is what bends the ray.
```

Every quantity a boundary changes now has a route to a number: the angle from Snell's law, the speed and wavelength from the ratio that crosses against it.

---

## Practice

```practice
questions:
  - ask: Light travelling in air strikes a car's windscreen at $35°$ from the normal. The glass has a refractive index of $1.52$. Calculate the angle of refraction in the glass.
    grade: achieved
    working:
      - math: n_1 \sin\theta_1 = n_2 \sin\theta_2
      - math: 1.00 \times \sin 35° = 1.52 \times \sin\theta_2
      - math: \sin\theta_2 = \dfrac{0.574}{1.52} = 0.377
      - math: \theta_2 = 22°
  - ask: Light passes from a swimming pool's water into the air above it. State whether the ray bends toward or away from the normal.
    grade: achieved
    working:
      - note: The ray bends away from the normal — leaving the denser medium, the wave speeds up.
  - ask: A ray of light inside the acrylic viewing panel of an aquarium tank strikes the outer surface at $20°$ from the normal and refracts into the air at $33°$. Find the refractive index of the acrylic.
    grade: merit
    working:
      - math: n_1 \sin\theta_1 = n_2 \sin\theta_2
      - math: n_{acrylic} \times \sin 20° = 1.00 \times \sin 33°
        note: The unknown sits on the side with the smaller angle, so the equation is rearranged before it is solved.
      - math: n_{acrylic} = \dfrac{0.545}{0.342} = 1.59
  - ask: Light of frequency $5.00 \times 10^{14}\ \text{Hz}$ travels through air and into a swimming pool, which has a refractive index of $1.33$. Find its wavelength in the water.
    grade: merit
    working:
      - math: v_{air} = f\lambda_{air}
        note: The wavelength in air has to be found before the boundary can be crossed.
      - math: \lambda_{air} = \dfrac{3.00 \times 10^8}{5.00 \times 10^{14}} = 6.00 \times 10^{-7}\ \text{m}
      - math: \dfrac{n_{water}}{n_{air}} = \dfrac{\lambda_{air}}{\lambda_{water}}
      - math: \dfrac{1.33}{1.00} = \dfrac{6.00 \times 10^{-7}}{\lambda_{water}}
      - math: \lambda_{water} = 4.51 \times 10^{-7}\ \text{m}
  - ask: A ray of light travelling through a sheet of glass enters a diamond. Explain, using Snell's law, whether the ray bends toward or away from the normal.
    grade: merit
    working:
      - math: n_{diamond} > n_{glass}
        note: Diamond's refractive index is the larger of the two, so light travels more slowly in diamond than in glass.
      - math: n_{glass}\sin\theta_1 = n_{diamond}\sin\theta_2
      - note: The larger index on the diamond side of the equation forces $\sin\theta_2$ smaller than $\sin\theta_1$, and so the smaller angle.
      - note: The ray bends toward the normal entering the diamond.
  - ask: A swimmer's underwater torch shines up towards the surface of a lake at $32°$ from the normal. The speed of light in the lake water is $2.26 \times 10^8\ \text{m s}^{-1}$ and in air is $3.00 \times 10^8\ \text{m s}^{-1}$. Calculate the angle at which the beam leaves the water.
    grade: excellence
    from: "2024"
    working:
      - math: \dfrac{n_{water}}{n_{air}} = \dfrac{v_{air}}{v_{water}}
        note: The refractive index is not given directly — it has to be found from the speeds before Snell's law can be used.
      - math: n_{water} = \dfrac{3.00 \times 10^8}{2.26 \times 10^8} = 1.33
      - math: n_{water} \sin\theta_1 = n_{air} \sin\theta_2
      - math: 1.33 \times \sin 32° = 1.00 \times \sin\theta_2
      - math: \sin\theta_2 = 0.703
      - math: \theta_2 = 45°
  - ask: A laser with a wavelength of $6.00 \times 10^{-7}\ \text{m}$ in air enters a glass prism at $28°$ from the normal. Its wavelength inside the glass is $4.00 \times 10^{-7}\ \text{m}$. Calculate the angle of refraction inside the prism.
    grade: excellence
    from: "2025"
    working:
      - math: \dfrac{n_{glass}}{n_{air}} = \dfrac{\lambda_{air}}{\lambda_{glass}}
        note: The refractive index is not given directly — it has to be found from the wavelengths before Snell's law can be used.
      - math: n_{glass} = 1.00 \times \dfrac{6.00 \times 10^{-7}}{4.00 \times 10^{-7}} = 1.50
      - math: n_{air} \sin\theta_1 = n_{glass} \sin\theta_2
      - math: 1.00 \times \sin 28° = 1.50 \times \sin\theta_2
      - math: \sin\theta_2 = 0.313
      - math: \theta_2 = 18°
```

---

## Summary

Refraction now has three related quantities. The refractive index sets how much a medium slows a wave down; Snell's law, $n_1\sin\theta_1 = n_2\sin\theta_2$, converts that into the angle a ray takes at a boundary; and the ratio $n_1/n_2 = v_2/v_1 = \lambda_2/\lambda_1$ finds the speed and wavelength that go with it — crossed against the refractive index ratio, not matched straight across it. Entering a denser medium bends a ray toward the normal; leaving one bends it away — both consequences of Snell's law's own algebra, not separate rules to remember.

B2 asks what happens when a ray leaves a denser medium at too large an angle to refract into the less dense one at all.
