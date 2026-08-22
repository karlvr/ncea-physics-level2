# B2—Total internal reflection

---

B1 established Snell's law and the direction light bends at a boundary: toward the normal entering a denser medium, away from it leaving one. Leaving the denser medium is the case this lesson pushes to its limit — the standard names both the total internal reflection that results and the critical angle at a plane boundary that decides it, and both are new here.

Total internal reflection is not a separate rule sitting beside Snell's law. It is what a boundary does once Snell's law has no angle of refraction left to give. Optical fibres and prism reflectors, the contexts the exam sets it in, both work by choosing geometry so that this happens every time, not by chance.

---

## The critical angle

Leaving a denser medium, the refracted ray bends away from the normal, so the angle of refraction is always greater than the angle of incidence. Call the medium the light is leaving $n_1$ and the one it is entering $n_2$, matching Snell's law's own labels. Snell's law says why the gap between the two angles grows: rearranged, $\sin\theta_2 = \dfrac{n_1}{n_2}\sin\theta_1$, and since $n_1$ is greater than $n_2$ leaving the denser medium, $\sin\theta_2$ is always a fixed multiple of $\sin\theta_1$ — bigger by the same ratio at every angle. That multiple carries $\sin\theta_2$ up to $1$, and $\theta_2$ up to $90°$, while $\theta_1$ is still short of it. The angle of incidence at which this happens is the critical angle, $\theta_c$.

```figure
caption: Deriving the critical angle
steps:
  - math: n_1 \sin\theta_1 = n_2 \sin\theta_2
    note: Snell's law, from B1. $n_1$ is the medium the light is leaving, $n_2$ the one it is entering.
  - math: n_1 \sin\theta_c = n_2 \sin 90°
    note: At the critical angle the refracted ray grazes along the boundary itself, so $\theta_2 = 90°$.
  - math: n_1 \sin\theta_c = n_2
    note: '$\sin 90° = 1$.'
  - math: \sin\theta_c = \dfrac{n_2}{n_1}
    note: Divide through by $n_1$.
```

The relationship is not on the resource sheet — Snell's law is, and $\theta_2 = 90°$ is the fact that turns it into this one. Substituting a condition into a general law, rather than recalling a second formula, is the method, and it works for any pair of media: the critical angle is a property of the pair, not of air in particular. The angle of incidence itself has dropped out of the relationship entirely — a given pair of media has one critical angle, whatever angle the light happens to arrive at.

```practice
caption: the critical angle
questions:
  - ask: Light inside a block of glass, refractive index $1.50$, reaches an air boundary, refractive index $1.00$. Calculate the critical angle.
    grade: achieved
    working:
      - math: \sin\theta_c = \dfrac{n_2}{n_1} = \dfrac{1.00}{1.50}
      - math: \theta_c = 41.8°
  - ask: A cut gemstone, refractive index $2.00$, sits in air. Show that the critical angle for light leaving the gemstone is $30°$.
    grade: achieved
    from: "2023"
    working:
      - math: \sin\theta_c = \dfrac{n_2}{n_1} = \dfrac{1.00}{2.00} = 0.500
        note: A show that answer states the substitution before the angle it produces.
      - math: \theta_c = 30°
  - ask: State whether the critical angle for a glass-air boundary changes as the angle of incidence changes, and explain your answer.
    grade: achieved
    working:
      - note: No — the critical angle depends only on the refractive indices of the two media.
      - note: '$\sin\theta_c = \dfrac{n_2}{n_1}$ has no angle of incidence left in it once $\theta_2$ has been set to $90°$.'
  - ask: A liquid's critical angle for a boundary with air is $45.6°$. Calculate the liquid's refractive index.
    grade: merit
    working:
      - math: \sin\theta_c = \dfrac{n_2}{n_1}
        note: The unknown this time is $n_1$, not $\theta_c$, so the relationship has to be rearranged before it can be used.
      - math: n_1 = \dfrac{n_2}{\sin\theta_c} = \dfrac{1.00}{\sin 45.6°}
      - math: n_1 = 1.40
```

---

## Total internal reflection

Below the critical angle, the boundary refracts most of the light through and reflects a small part of it — the faint reflection visible in a shop window, alongside whatever is seen through the glass, is this partial reflection. Beyond the critical angle, Snell's law has no angle of refraction left to give: none of the light crosses the boundary, and the boundary reflects all of it. This is total internal reflection, and it needs two conditions together: the light must be leaving the denser of the two media, and its angle of incidence must be greater than the critical angle for that pair of media.

Reverse the direction and neither condition can be met. Entering the denser medium, the refracted ray bends toward the normal, so the angle of refraction is always smaller than the angle of incidence. The angle of refraction can never reach $90°$, so no critical angle exists for that direction — light entering a denser medium always finds a refracted ray to follow, however steep the angle of incidence.

```figure
caption: Three angles of incidence at one boundary
steps:
  - graph:
      domain: [-4, 4]
      segments:
        - from: [-4, 0]
          to: [4, 0]
          label: boundary
        - from: [0, -3]
          to: [0, 3]
          dashed: true
          label: normal
        - from: [-1.0, -2.8]
          to: [0, 0]
          color: a
          arrow: true
        - from: [0, 0]
          to: [1.5, 2.6]
          color: a
          arrow: true
          label: refracts, bent away from the normal
        - from: [-1.9, -2.3]
          to: [0, 0]
          color: b
          arrow: true
        - from: [0, 0]
          to: [3.0, 0]
          color: b
          arrow: true
          label: grazes the boundary
        - from: [-2.5, -1.7]
          to: [0, 0]
          color: c
          arrow: true
        - from: [0, 0]
          to: [2.5, -1.7]
          color: c
          arrow: true
          label: reflects, nothing crosses
    note: The denser medium sits below the boundary. Below the critical angle the ray refracts into the less dense medium above it. At the critical angle the refracted ray runs along the boundary itself, at 90° to the normal. Beyond it nothing refracts at all — the ray reflects back into the denser medium, at the same angle to the normal it arrived at.
```

Total internal reflection is not partial reflection grown larger. Once the angle of incidence passes the critical angle, refraction stops happening at all, and the reflection is complete rather than partial.

```practice
caption: conditions for total internal reflection
questions:
  - ask: A ray of light inside a glass block increasingly steepens its angle of incidence at the glass-air boundary. Past a certain angle, the ray no longer crosses into the air at all — it bounces off the inner surface completely. Name the phenomenon, and describe the two conditions needed for it to occur.
    grade: merit
    from: "2025"
    working:
      - note: Total internal reflection — Snell's law has no angle of refraction left to give.
      - note: The ray has to be leaving the denser of the two media.
      - note: The angle of incidence has to be greater than the critical angle for the glass-air boundary.
  - ask: Explain why total internal reflection can happen for light travelling from glass into air, but never for light travelling from air into glass.
    grade: merit
    working:
      - note: Entering the glass, the refracted ray bends toward the normal, so the angle of refraction is always smaller than the angle of incidence.
      - note: The angle of refraction can never reach $90°$ from that direction, so no critical angle exists for it.
      - note: Total internal reflection needs an angle of incidence beyond a critical angle, so it can only happen leaving the denser medium, never entering it.
```

---

## Optical fibres and prism reflectors

An optical fibre carries light along a thin core of glass or plastic, surrounded by a cladding whose refractive index is lower than the core's. Light launched into the core steeply enough strikes the core-cladding boundary beyond the critical angle every time it reaches the edge, so it reflects rather than refracting out — however many times it bounces down the fibre's length, none of it is lost to refraction. The cladding's refractive index has to be lower than the core's, or light travelling from core to cladding would be entering a denser medium, and total internal reflection cannot happen in that direction.

A fibre bent gently still guides light the same way: bending the core changes the angle of incidence at the boundary from one reflection to the next, but as long as every one of those angles stays beyond the critical angle, every reflection stays total. Bend the fibre too sharply and some of those angles drop below the critical angle, and light escapes into the cladding at that point instead of reflecting — which is why a fibre optic cable is built with a minimum bend radius.

A right-angled prism, cut with two $45°$ angles, reflects light the way a mirror does, without a mirror's silvered coating. A ray entering perpendicular to one short face travels straight through — no bending, since it meets that face at $0°$ to the normal — to strike the hypotenuse at $45°$ to the normal. Glass's critical angle for a boundary with air sits close to $42°$, so $45°$ is beyond it: the hypotenuse reflects the ray by total internal reflection, turning its direction through $90°$ before it leaves through the second short face. Binoculars and periscopes use pairs of these prisms in place of mirrors, because the reflection loses none of the light a silvered surface would absorb, and glass does not tarnish the way a metal coating does.

A cut gemstone applies the same idea repeatedly rather than once. Diamond's refractive index, $2.42$, gives a critical angle near $24°$, low enough that a ray entering the stone meets a facet beyond the critical angle at almost every internal reflection. The ray bounces from facet to facet inside the stone, losing none of its intensity to refraction at each one, until it finally meets a facet at an angle below the critical angle and escapes — the repeated total internal reflection is what gives a well-cut diamond its sparkle.

All three devices work by arranging geometry so the critical-angle condition holds every time, rather than relying on it as a possibility.

```practice
caption: optical fibres
questions:
  - ask: Optical fibres keep light inside the core by total internal reflection at the core-cladding boundary. State the two conditions this requires, and explain what would happen to a light ray inside the fibre if the cladding had a higher refractive index than the core.
    grade: merit
    working:
      - note: The core's refractive index must be higher than the cladding's, and the angle of incidence at the boundary must be greater than the critical angle for that pair.
      - note: If the cladding's refractive index were higher, light travelling from the core to the cladding would be entering a denser medium.
      - note: Total internal reflection cannot happen in that direction, so the ray would refract out through the cladding instead of reflecting back into the core.
  - ask: Explain why an optical fibre bent around too tight a curve leaks light, in terms of the angle of incidence at the core-cladding boundary.
    grade: merit
    working:
      - note: Bending the fibre changes the angle of incidence at the core-cladding boundary from one reflection to the next.
      - note: A sharp enough bend brings that angle below the critical angle for the core-cladding pair.
      - note: Below the critical angle the boundary refracts most of the light through, so it escapes into the cladding instead of reflecting back into the core.
```

---

## Practice

Work these on paper before revealing anything. They are ordered easiest first, and the band each one is pitched at is the band the marker would award for doing it well.

```practice
questions:
  - ask: A diver's underwater torch shines up toward the surface of the water, refractive index $1.33$. Calculate the critical angle for light leaving the water into air, refractive index $1.00$.
    grade: achieved
    working:
      - math: \sin\theta_c = \dfrac{n_2}{n_1} = \dfrac{1.00}{1.33}
      - math: \theta_c = 48.8°
  - ask: A light pipe is made from a rod of dense glass, refractive index $1.60$, surrounded by air. Show that the critical angle for light inside the rod is $38.7°$.
    grade: achieved
    working:
      - math: \sin\theta_c = \dfrac{n_2}{n_1} = \dfrac{1.00}{1.60} = 0.625
      - math: \theta_c = 38.7°
  - ask: A pane of glass has a critical angle of $41.8°$ for light travelling from the glass into air. Explain why a ray inside the glass meeting the glass-air boundary at $20°$ to the normal partly reflects and partly refracts, while a ray meeting the boundary at $50°$ reflects completely.
    grade: merit
    working:
      - note: "$20°$ is below the critical angle, so the boundary still refracts most of the light through — only a small part of it reflects."
      - note: "$50°$ is beyond the critical angle, so no angle of refraction exists for it — all of the light reflects instead."
  - ask: The core of an optical fibre has refractive index $1.50$. Light inside the core meets the core-cladding boundary at exactly the critical angle, $69.0°$. Calculate the refractive index of the cladding.
    grade: merit
    working:
      - math: n_2 = n_1 \sin\theta_c
        note: Rearranged from $\sin\theta_c = \dfrac{n_2}{n_1}$.
      - math: n_2 = 1.50 \times \sin 69.0°
      - math: n_2 = 1.40
  - ask: A periscope uses a right-angled glass prism, refractive index $1.50$, in place of a mirror. A ray enters one short face at right angles and strikes the hypotenuse at $45°$ to the normal. Use a calculation to explain why the ray reflects off the hypotenuse instead of refracting through it.
    grade: excellence
    working:
      - math: \sin\theta_c = \dfrac{n_2}{n_1} = \dfrac{1.00}{1.50}
        note: The critical angle for the glass-air boundary has to be found before the angle of incidence can be judged against it.
      - math: \theta_c = 41.8°
      - note: "$45°$ is greater than $41.8°$, so the ray meets the hypotenuse beyond the critical angle."
      - note: The ray is also leaving the denser medium, glass, for air — both conditions for total internal reflection hold, so the hypotenuse reflects the ray completely.
  - ask: Light of wavelength $6.00 \times 10^{-7}\ \text{m}$ in air enters a liquid, where its wavelength becomes $4.50 \times 10^{-7}\ \text{m}$. Calculate the liquid's refractive index, then find the critical angle for light travelling from the liquid back into air.
    grade: excellence
    working:
      - math: n = \dfrac{6.00\times 10^{-7}}{4.50\times 10^{-7}} = 1.333
        note: B1's relationship between refractive index and wavelength ratio, since neither speed nor angle is given. A guard digit carries through, since this result feeds the next calculation.
      - math: \sin\theta_c = \dfrac{1.00}{1.333}
        note: The liquid is now the denser medium the light is leaving, so it takes the $n_1$ role in the critical-angle relationship.
      - math: \theta_c = 48.6°
```

---

## Summary

The critical angle is a property of a pair of media, $\sin\theta_c = \dfrac{n_2}{n_1}$, derived from Snell's law by setting the angle of refraction to $90°$ — not a formula to recall, but one line of substitution to redo whenever it is needed. Total internal reflection needs both conditions together: the angle of incidence beyond that angle, and the light leaving the denser medium. Short of either, the boundary refracts.

Optical fibres and prism reflectors do not rely on total internal reflection happening — they are built so it must, by choosing the cladding's refractive index or the prism's angle in advance.

B3 turns from boundaries to curved surfaces: mirrors that form images by reflection alone, with their own ray diagrams and their own equation for where the image lands.
