# B2—Total internal reflection

---

B1 gave Snell's law and the direction light bends at a boundary. Light bends toward the normal when it enters a denser medium, and away from the normal when it leaves one. This lesson takes the leaving case to its limit. Past one angle of incidence, no light leaves at all. The standard names both the critical angle at a plane boundary and the total internal reflection that follows from it. Both are new here.

Total internal reflection is not a new rule. It follows from Snell's law. Optical fibres and prism reflectors are the contexts the exam sets. Both are built so that total internal reflection happens every time.

---

## The critical angle

The critical angle is the angle of incidence at which the refracted ray leaves along the boundary itself. It applies to light leaving a denser medium for a less dense one. At the critical angle, the angle of refraction is $90°$.

Light leaving a denser medium bends away from the normal. So the angle of refraction is always greater than the angle of incidence. Call the medium the light leaves $n_1$ and the medium it enters $n_2$, as in Snell's law. Rearranged, Snell's law gives $\sin\theta_2 = \dfrac{n_1}{n_2}\sin\theta_1$. Leaving the denser medium, $n_1$ is greater than $n_2$, so $\sin\theta_2$ is always larger than $\sin\theta_1$ by the same ratio. A sine cannot be greater than $1$. So $\sin\theta_2$ reaches $1$, and $\theta_2$ reaches $90°$, while $\theta_1$ is still less than $90°$. The angle of incidence where this happens is the critical angle, $\theta_c$.

```figure
caption: Deriving the critical angle
steps:
  - math: n_1 \sin\theta_1 = n_2 \sin\theta_2
    note: Snell's law. $n_1$ is the medium the light is leaving, $n_2$ the one it is entering.
  - math: n_1 \sin\theta_c = n_2 \sin 90°
    note: At the critical angle the refracted ray grazes along the boundary itself, so $\theta_2 = 90°$.
  - math: n_1 \sin\theta_c = n_2
    note: '$\sin 90° = 1$.'
  - math: \sin\theta_c = \dfrac{n_2}{n_1}
    note: Divide through by $n_1$.
```

The resource sheet does not print this relationship. It prints Snell's law. To find the critical angle, put $\theta_2 = 90°$ into Snell's law and rearrange. The critical angle depends only on the two refractive indices. So each pair of media has one critical angle, whatever angle the light arrives at. The pair need not include air. In a question, write Snell's law, set the angle of refraction to $90°$, and solve for the unknown. The unknown may be the angle or one of the indices.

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
        note: A "show that" answer states the substitution before the angle it produces.
      - math: \theta_c = 30°
  - ask: State whether the critical angle for a glass-air boundary changes as the angle of incidence changes, and explain your answer.
    grade: achieved
    working:
      - note: No. The critical angle depends only on the refractive indices of the two media.
      - note: '$\sin\theta_c = \dfrac{n_2}{n_1}$ has no angle of incidence left in it once $\theta_2$ has been set to $90°$.'
  - ask: A liquid's critical angle for a boundary with air is $45.6°$. Calculate the liquid's refractive index.
    grade: merit
    working:
      - math: \sin\theta_c = \dfrac{n_2}{n_1}
        note: The unknown this time is $n_1$, not $\theta_c$, so rearrange the relationship.
      - math: n_1 = \dfrac{n_2}{\sin\theta_c} = \dfrac{1.00}{\sin 45.6°}
      - math: n_1 = 1.40
```

---

## Total internal reflection

Total internal reflection is the reflection of all the light at a boundary, with none refracted through. It happens when light in a denser medium meets the boundary at an angle of incidence greater than the critical angle.

Below the critical angle, the boundary refracts most of the light through and reflects a small part. The faint reflection in a shop window, beside the view through the glass, is this partial reflection. Above the critical angle, Snell's law would need $\sin\theta_2$ greater than $1$, and no angle has that sine. So no refracted ray exists. None of the light crosses the boundary, and the boundary reflects all of it. Total internal reflection needs two conditions together. The light must be leaving the denser of the two media. Its angle of incidence must be greater than the critical angle for that pair of media.

If the light travels the other way, into the denser medium, the first condition fails. The refracted ray bends toward the normal, so the angle of refraction is always smaller than the angle of incidence. The angle of refraction can never reach $90°$, so no critical angle exists for that direction. Light entering a denser medium always has a refracted ray, however large the angle of incidence.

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
    note: The denser medium is below the boundary. Below the critical angle the ray refracts into the less dense medium above. At the critical angle the refracted ray runs along the boundary, at 90° to the normal. Beyond it nothing refracts. The ray reflects back into the denser medium, at the same angle to the normal it arrived at.
```

Partial reflection and total internal reflection are different. Below the critical angle, a little light reflects and most refracts. Above the critical angle, refraction stops and all the light reflects. In a question, check both conditions: the light leaves the denser medium, and the angle of incidence is greater than the critical angle.

```practice
caption: conditions for total internal reflection
questions:
  - ask: A ray of light inside a glass block meets the glass-air boundary at a steadily increasing angle of incidence. Past a certain angle, the ray no longer crosses into the air. It reflects completely off the inner surface. Name the phenomenon, and describe the two conditions needed for it to occur.
    grade: merit
    from: "2025"
    working:
      - note: Total internal reflection. No refracted ray exists, so all the light reflects.
      - note: The ray must be leaving the denser of the two media.
      - note: The angle of incidence must be greater than the critical angle for the glass-air boundary.
  - ask: Explain why total internal reflection can happen for light travelling from glass into air, but never for light travelling from air into glass.
    grade: merit
    working:
      - note: Entering the glass, the refracted ray bends toward the normal, so the angle of refraction is always smaller than the angle of incidence.
      - note: The angle of refraction can never reach $90°$ from that direction, so no critical angle exists for it.
      - note: Total internal reflection needs an angle of incidence beyond a critical angle, so it can only happen leaving the denser medium, never entering it.
```

---

## Optical fibres and prism reflectors

An optical fibre carries light along a thin core of glass or plastic. A cladding with a lower refractive index than the core surrounds it. Light enters the core at a small angle to the axis of the fibre. So it meets the core-cladding boundary at a large angle of incidence, greater than the critical angle, every time it reaches the edge. The boundary reflects all of the light, and none refracts out. However many times the light reflects along the fibre, none of it is lost to refraction. The cladding's refractive index must be lower than the core's. Otherwise light travelling from core to cladding would enter a denser medium, and total internal reflection cannot happen in that direction.

A gently bent fibre still guides light the same way. The bend changes the angle of incidence at the boundary from one reflection to the next. As long as every angle stays beyond the critical angle, every reflection stays total. Bend the fibre too sharply and some angles drop below the critical angle. Light then escapes into the cladding at that point instead of reflecting. That is why a fibre optic cable has a minimum bend radius.

A right-angled prism, cut with two $45°$ angles, reflects light the way a mirror does, without a silvered coating. A ray that enters perpendicular to one short face travels straight through, because it meets that face at $0°$ to the normal. It strikes the hypotenuse at $45°$ to the normal. Glass's critical angle for a boundary with air is close to $42°$, so $45°$ is beyond it. The hypotenuse reflects the ray by total internal reflection and turns it through $90°$, and the ray leaves through the second short face. Binoculars and periscopes use pairs of these prisms in place of mirrors. The reflection loses none of the light a silvered surface would absorb, and glass does not tarnish as a metal coating does.

A cut gemstone applies the same idea many times. Diamond's refractive index, $2.42$, gives a critical angle near $24°$. That is low enough that a ray inside the stone meets a facet beyond the critical angle at almost every internal reflection. The ray bounces from facet to facet and loses none of its intensity to refraction, until it meets a facet below the critical angle and escapes. The repeated total internal reflection gives a well-cut diamond its sparkle.

In all three devices, the shape or the choice of materials keeps the angle of incidence greater than the critical angle at every reflection. In an explanation question, name the denser medium, compare the angle of incidence with the critical angle, and state that all the light reflects.

```practice
caption: optical fibres
questions:
  - ask: Optical fibres keep light inside the core by total internal reflection at the core-cladding boundary. State the two conditions this requires, and explain what would happen to a light ray inside the fibre if the cladding had a higher refractive index than the core.
    grade: merit
    working:
      - note: The core's refractive index must be higher than the cladding's, and the angle of incidence at the boundary must be greater than the critical angle for that pair.
      - note: If the cladding's refractive index were higher, light travelling from the core to the cladding would enter a denser medium.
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
  - ask: State what is meant by the critical angle for a boundary between two media.
    grade: achieved
    from: "2023"
    working:
      - note: The critical angle is the angle of incidence, for light leaving the denser medium, at which the angle of refraction is $90°$. The refracted ray then grazes along the boundary.
      - note: At any larger angle of incidence, no refracted ray exists and the boundary reflects all of the light.
  - ask: A pane of glass has a critical angle of $41.8°$ for light travelling from the glass into air. Explain why a ray inside the glass meeting the glass-air boundary at $20°$ to the normal partly reflects and partly refracts, while a ray meeting the boundary at $50°$ reflects completely.
    grade: merit
    working:
      - note: "$20°$ is below the critical angle, so the boundary still refracts most of the light through. Only a small part reflects."
      - note: "$50°$ is beyond the critical angle, so no angle of refraction exists for it. All of the light reflects."
  - ask: The core of an optical fibre has refractive index $1.50$. Light inside the core meets the core-cladding boundary at exactly the critical angle, $69.0°$. Calculate the refractive index of the cladding.
    grade: merit
    working:
      - math: \sin\theta_c = \dfrac{n_2}{n_1} \quad\Rightarrow\quad n_2 = n_1 \sin\theta_c
      - math: n_2 = 1.50 \times \sin 69.0°
      - math: n_2 = 1.40
  - ask: A periscope uses a right-angled glass prism, refractive index $1.50$, in place of a mirror. A ray enters one short face at right angles and strikes the hypotenuse at $45°$ to the normal. Use a calculation to explain why the ray reflects off the hypotenuse instead of refracting through it.
    grade: excellence
    working:
      - math: \sin\theta_c = \dfrac{n_2}{n_1} = \dfrac{1.00}{1.50}
        note: Find the critical angle for the glass-air boundary first, then compare the angle of incidence with it.
      - math: \theta_c = 41.8°
      - note: "$45°$ is greater than $41.8°$, so the ray meets the hypotenuse beyond the critical angle."
      - note: The ray is also leaving the denser medium, glass, for air. Both conditions for total internal reflection hold, so the hypotenuse reflects the ray completely.
  - ask: Light of wavelength $6.00 \times 10^{-7}\ \text{m}$ in air enters a liquid, where its wavelength becomes $4.50 \times 10^{-7}\ \text{m}$. Calculate the liquid's refractive index, then find the critical angle for light travelling from the liquid back into air.
    grade: excellence
    working:
      - math: \dfrac{n}{n_{air}} = \dfrac{\lambda_{air}}{\lambda_{liquid}}
        note: The refractive index from the ratio of the wavelengths, because neither speed nor angle is given.
      - math: n = \dfrac{6.00\times 10^{-7}}{4.50\times 10^{-7}} = 1.333
        note: Keep an extra digit, because this result feeds the next calculation.
      - math: \sin\theta_c = \dfrac{n_2}{n_1} = \dfrac{1.00}{1.333}
        note: The liquid is now the denser medium the light is leaving, so it is $n_1$ in the critical-angle relationship.
      - math: \theta_c = 48.6°
```

---

## Summary

The critical angle is the angle of incidence at which the refracted ray runs along the boundary, for light leaving the denser medium. Each pair of media has one critical angle, $\sin\theta_c = \dfrac{n_2}{n_1}$. It comes from Snell's law with the angle of refraction set to $90°$, so it does not need to be memorised. Total internal reflection is the reflection of all the light at a boundary, with none refracted. It needs both conditions together: the light leaves the denser medium, and the angle of incidence is greater than the critical angle. Without either, some light refracts through.

Optical fibres and prism reflectors are built so that total internal reflection happens at every reflection, by the choice of the cladding's refractive index or the prism's angle.

B3 turns from boundaries to curved surfaces: mirrors that form images by reflection alone, with their own ray diagrams and their own equation for where the image forms.
