# B1—Refraction and Snell's law

---

A2 showed what happens to a wave at a boundary between two media. Its speed changes, its wavelength changes to match, and its frequency does not change. A2 showed this with sketches, without numbers. This lesson supplies the numbers. The refractive index $n$ measures how much a medium slows a wave. Snell's law turns that measurement into the exact angle a ray takes at a boundary, and into the speed and wavelength it carries into the new medium.

---

## Refractive index

The **refractive index** $n$ of a medium says how much it slows a wave, compared with a reference medium. The reference is usually air, which for these questions is close enough to a vacuum to share its value, $n = 1.00$. A larger refractive index means a slower wave. Water has a refractive index of $1.33$, window glass around $1.5$, and diamond $2.42$. Each is a slower medium for light than the last. The medium with the larger refractive index of a pair is **optically denser**, whatever its physical density.

An explanation built on the refractive index states this comparison directly. The principle is what a refractive index measures. The answer applies it to the two media named.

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
      - note: Light travels more slowly in the medium of index $2.4$ than in the medium of index $1.5$. Optically denser names the slower medium, whatever the physical densities.
```

The refractive index compares two media. Snell's law turns that comparison into an exact angle at the boundary.

---

## Snell's law

The angle a ray makes with a boundary is always measured from the **normal**, the line perpendicular to the boundary at the point the ray crosses it. It is never measured from the boundary itself. Snell's law relates the refractive indices of the two media to the angles on either side of the normal:

```figure
caption: Snell's law
steps:
  - math: n_1 \sin\theta_1 = n_2 \sin\theta_2
    note: $\theta_1$ and $\theta_2$ are measured from the normal. The subscripts label the same medium on both sides of the equation. Whichever medium is called $1$ carries its angle and its refractive index together.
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
    note: Entering the denser medium, the wave slows and the ray bends toward the normal. The refracted ray is at a smaller angle from the normal than the incident ray.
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
    note: Leaving the denser medium, the wave speeds up and the ray bends away from the normal. The refracted ray is at a larger angle from the normal than the incident ray.
```

Snell's law gives the reason. If the second medium is denser, $n_2$ is larger, so $\sin\theta_2$ must be smaller than $\sin\theta_1$ to keep the equation balanced. The ray bends toward the normal. Leaving a denser medium, $n_2$ is smaller, so $\sin\theta_2$ grows. The ray bends away. Both are the same equation, read for whichever side has the larger index.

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
      - note: Leaving glass for air, the wave speeds up. The change in speed bends the ray.
      - note: The ray bends away from the normal. By Snell's law, a larger speed in the second medium means a larger $\sin\theta_2$, and so a larger angle.
  - ask: A ray of light in air strikes a block of an unknown material at $55°$ from the normal and refracts to $30°$. Find the refractive index of the material.
    grade: merit
    working:
      - math: n_1 \sin\theta_1 = n_2 \sin\theta_2
      - math: 1.00 \times \sin 55° = n_2 \times \sin 30°
        note: The unknown is on the side with the smaller angle, so rearrange the equation.
      - math: n_2 = \dfrac{0.819}{0.500} = 1.64
```

Snell's law fixes the angle. The speed and the wavelength in the new medium follow from the same refractive indices, by a second relationship.

---

## Speed and wavelength across a boundary

The resource sheet gives a second relationship beside Snell's law. It connects the same two refractive indices to the speed and the wavelength on either side of the boundary. The refractive index ratio and the speed ratio run opposite ways. The common error is to match the subscripts straight across, $n_1/n_2 = v_1/v_2$. The medium with the larger refractive index has the smaller speed, so the ratio must flip: $n_1/n_2 = v_2/v_1$. The wavelength ratio follows the speed ratio, because frequency never changes at a boundary and $v = f\lambda$. A slower wave has a shorter wavelength at the same frequency.

```figure
caption: The ratio form
steps:
  - math: \dfrac{n_1}{n_2} = \dfrac{v_2}{v_1} = \dfrac{\lambda_2}{\lambda_1}
    note: The refractive index ratio and the speed ratio cross. Medium $1$ is over medium $2$ on the left, and medium $2$ over medium $1$ on the right.
```

```figure
caption: Finding a speed from a refractive index
steps:
  - math: n_{air} = 1.00 \qquad n_{pounamu} = 1.60 \qquad v_{air} = 3.00 \times 10^8\ \text{m s}^{-1}
    note: Nephrite pounamu has a refractive index of about $1.60$.
  - math: \dfrac{n_{pounamu}}{n_{air}} = \dfrac{v_{air}}{v_{pounamu}}
    note: The subscripts cross. The larger refractive index is over the smaller speed.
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
      - note: The light slows as it enters the acrylic. The change of speed at the boundary bends the ray.
```

Every quantity a boundary changes now has a calculation. The angle comes from Snell's law. The speed and wavelength come from the ratio that crosses against it.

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
      - note: The ray bends away from the normal. Leaving the denser medium, the wave speeds up.
  - ask: A ray of light bends as it passes from air into water. Name the phenomenon, and state what property of the light changes at the boundary to cause the bend.
    grade: achieved
    working:
      - note: Refraction.
      - note: The speed of the light changes at the boundary. Light travels more slowly in water than in air, and the change of speed bends the ray.
  - ask: In Snell's law, $n_1 \sin\theta_1 = n_2 \sin\theta_2$, state what $n_1$ and $n_2$ represent, and state the line from which $\theta_1$ and $\theta_2$ are measured.
    grade: achieved
    from: "2024"
    working:
      - note: The refractive indices of the two media, the one the ray is in before the boundary and the one it enters.
      - note: Both angles are measured from the normal, the line perpendicular to the boundary at the point the ray crosses it, never from the boundary itself.
  - ask: A ray of light inside the acrylic viewing panel of an aquarium tank strikes the outer surface at $20°$ from the normal and refracts into the air at $33°$. Find the refractive index of the acrylic.
    grade: merit
    working:
      - math: n_1 \sin\theta_1 = n_2 \sin\theta_2
      - math: n_{acrylic} \times \sin 20° = 1.00 \times \sin 33°
        note: The unknown is on the side with the smaller angle, so rearrange the equation.
      - math: n_{acrylic} = \dfrac{0.545}{0.342} = 1.59
  - ask: Light of frequency $5.00 \times 10^{14}\ \text{Hz}$ travels through air and into a swimming pool, which has a refractive index of $1.33$. Find its wavelength in the water.
    grade: merit
    working:
      - math: v_{air} = f\lambda_{air}
        note: Find the wavelength in air first.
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
  - ask: Light passes from air into a diamond. State what happens to the frequency of the light, and explain why the wavelength changes even though the frequency does not.
    grade: merit
    from: "2023"
    working:
      - note: The frequency does not change. The source sets it, and the boundary cannot alter it.
      - note: The light slows down in the diamond, because diamond's refractive index is larger than air's.
      - math: v = f\lambda
        note: With $f$ fixed and $v$ smaller, the wavelength must be shorter in the diamond.
  - ask: A swimmer's underwater torch shines up towards the surface of a lake at $32°$ from the normal. The speed of light in the lake water is $2.26 \times 10^8\ \text{m s}^{-1}$ and in air is $3.00 \times 10^8\ \text{m s}^{-1}$. Calculate the angle at which the beam leaves the water.
    grade: excellence
    from: "2024"
    working:
      - math: \dfrac{n_{water}}{n_{air}} = \dfrac{v_{air}}{v_{water}}
        note: The refractive index is not given. Find it from the speeds before you use Snell's law.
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
        note: The refractive index is not given. Find it from the wavelengths before you use Snell's law.
      - math: n_{glass} = 1.00 \times \dfrac{6.00 \times 10^{-7}}{4.00 \times 10^{-7}} = 1.50
      - math: n_{air} \sin\theta_1 = n_{glass} \sin\theta_2
      - math: 1.00 \times \sin 28° = 1.50 \times \sin\theta_2
      - math: \sin\theta_2 = 0.313
      - math: \theta_2 = 18°
```

---

## Summary

Refraction now has three related quantities. The refractive index says how much a medium slows a wave. Snell's law, $n_1\sin\theta_1 = n_2\sin\theta_2$, converts that into the angle a ray takes at a boundary. The ratio $n_1/n_2 = v_2/v_1 = \lambda_2/\lambda_1$ gives the speed and wavelength, crossed against the refractive index ratio and not matched straight across. Entering a denser medium bends a ray toward the normal. Leaving one bends it away. Both follow from the algebra of Snell's law, and are not separate rules.

B2 asks what happens when a ray leaves a denser medium at too large an angle to refract into the less dense one.
