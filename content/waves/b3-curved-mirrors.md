# B3—Curved mirrors

---

B1 and B2 both worked at a boundary between two media, where a ray splits into a reflected part and a refracted part. A mirror's surface refracts nothing. It reflects every ray it meets, by the law A2 gave for a flat surface: the angle of incidence equals the angle of reflection, both measured from the normal. A flat mirror applies that law the same way at every point, so it forms one kind of image only, upright and the same size, directly behind itself. A curved mirror applies the same law, but the normal points in a different direction at every point along the curve. Rays that leave one point of an object are bent back to meet again, or appear to meet, at one point in space. This lesson finds that point, and says what kind of image stands there.

Two shapes of mirror do this: concave, which curves toward the object, and convex, which curves away from it. Both use the same three ideas: a focal point, the principal rays, and one equation relating object and image. B4 reuses all three for lenses.

---

## Concave and convex mirrors

A mirror's **principal axis** is the line through its centre, perpendicular to the mirror at that point. Every distance in this lesson is measured along it. A **concave** mirror's reflecting surface curves toward whatever stands in front of it, like the inside of a bowl. It brings parallel rays travelling in along the axis together at a single point in front of the mirror, its **focal point** $F$. The rays actually meet there, so a concave mirror is **converging**. A **convex** mirror curves the other way, like the outside of a bowl, and spreads parallel rays apart. They leave as though they had come from a point *behind* the mirror, where no ray reaches. A convex mirror is **diverging**, and its focal point is this apparent point behind it.

Each mirror is part of a larger sphere. The centre of that sphere is the mirror's **centre of curvature** $C$, on the same side of the mirror as $F$. The **focal length** $f$ is the distance from the mirror to $F$. It is always half the radius of curvature: $f = \dfrac{R}{2}$.

```figure
caption: Focal point and centre of curvature
steps:
  - graph:
      domain: [-5, 3]
      segments:
        - from: [0, -3]
          to: [0, 3]
          label: mirror
      points:
        - at: [-2, 0]
          label: F
        - at: [-4, 0]
          label: C
    note: A concave mirror, drawn as a straight segment on the axis. Its true surface curves gently toward whatever stands in front of it. Both $F$ and $C$ are in front of the mirror, on the same side as the object.
  - graph:
      domain: [-2, 7]
      segments:
        - from: [0, -3]
          to: [0, 3]
          label: mirror
      points:
        - at: [3, 0]
          label: F
        - at: [6, 0]
          label: C
    note: A convex mirror curves away from the object. Its $F$ and $C$ are behind the mirror, where no ray reaches. That is why the mirror equation later treats a convex focal length as negative.
```

```practice
caption: concave and convex mirrors
questions:
  - ask: A satellite dish's concave reflector has a radius of curvature of $60\ \text{cm}$. Calculate its focal length.
    grade: achieved
    working:
      - math: f = \dfrac{R}{2} = \dfrac{60}{2}
      - math: f = 30\ \text{cm}
  - ask: State whether a convex mirror converges or diverges parallel rays striking it, and explain why in terms of the direction its surface curves.
    grade: achieved
    working:
      - note: A convex mirror diverges parallel rays.
      - note: Its surface curves away from the object, and spreads reflected rays apart instead of bringing them together. They leave as though from a point behind the mirror, which no ray reaches.
```

The rest of the lesson builds on which side of the mirror $F$ and $C$ are. That decides where an image can form, and it is the reason the mirror equation needs a sign convention.

---

## The principal rays

An image forms where the rays leaving one point of the object meet again after reflection. There is no need to trace every ray. Three rays leaving the tip of the object reflect by rules simple enough to draw without measuring an angle. Any two of them locate the image. The third is a check.

- A ray travelling parallel to the axis reflects through $F$.
- A ray travelling through $F$ reflects parallel to the axis.
- A ray travelling through $C$ meets the mirror square-on, along the radius, and reflects straight back along its own path.

For a convex mirror the same three rules hold, read for the focal point and centre of curvature *behind* the mirror. A ray parallel to the axis reflects as though it had come from $F$. A ray aimed at $F$ reflects parallel to the axis. A ray aimed at $C$ reflects straight back.

```figure
caption: Locating the image of an object beyond C
steps:
  - graph:
      domain: [-7, 2]
      segments:
        - from: [0, -3]
          to: [0, 3]
          label: mirror
        - from: [-6, 0]
          to: [-6, 2]
          arrow: true
          label: object
      points:
        - at: [-2, 0]
          label: F
        - at: [-4, 0]
          label: C
    note: A concave mirror with an object standing beyond its centre of curvature $C$.
  - graph:
      domain: [-7, 2]
      segments:
        - from: [0, -3]
          to: [0, 3]
          label: mirror
        - from: [-6, 0]
          to: [-6, 2]
          arrow: true
          label: object
        - from: [-6, 2]
          to: [0, 2]
          arrow: true
          color: a
          label: parallel ray
        - from: [0, 2]
          to: [-3, -1]
          arrow: true
          color: a
      points:
        - at: [-2, 0]
          label: F
        - at: [-4, 0]
          label: C
    note: The ray parallel to the axis reflects through $F$, and continues to a point below the axis.
  - graph:
      domain: [-7, 2]
      segments:
        - from: [0, -3]
          to: [0, 3]
          label: mirror
        - from: [-6, 0]
          to: [-6, 2]
          arrow: true
          label: object
        - from: [-6, 2]
          to: [0, 2]
          arrow: true
          color: a
          label: parallel ray
        - from: [0, 2]
          to: [-3, -1]
          arrow: true
          color: a
        - from: [-6, 2]
          to: [0, -1]
          arrow: true
          color: b
          label: ray through F
        - from: [0, -1]
          to: [-3, -1]
          arrow: true
          color: b
        - from: [-3, 0]
          to: [-3, -1]
          arrow: true
          label: image
      points:
        - at: [-2, 0]
          label: F
        - at: [-4, 0]
          label: C
    note: The ray through $F$ reflects parallel to the axis, and crosses the first ray at the same point. Both rays actually cross there, in front of the mirror. The image is real, inverted, and smaller than the object.
```

A **real image** forms where reflected rays actually converge. Light really is there, so a screen held at that point catches it. A real image always forms in front of the mirror. Where the object stands decides the image's size. Beyond $C$, the image forms between $F$ and $C$, smaller than the object. At $C$ exactly, the image forms at $C$ too, the same size as the object. Between $C$ and $F$, the image forms beyond $C$, larger than the object. All three are real and inverted.

```practice
caption: reading a ray diagram
questions:
  - ask: State the three properties of the image formed when an object stands beyond the centre of curvature of a concave mirror.
    grade: achieved
    working:
      - note: Real, inverted, and diminished.
  - ask: Explain why a ray aimed at the centre of curvature of a concave mirror reflects straight back along its own path, rather than at some other angle.
    grade: merit
    working:
      - note: The centre of curvature is the centre of the sphere the mirror's surface belongs to, so a ray aimed at it travels along a radius of that sphere.
      - note: A radius meets a spherical surface at a right angle, so the ray strikes the mirror square-on and reflects straight back the way it came.
```

Two rays, correctly reflected, place an image exactly. The mirror equation, later in this lesson, does the same job with numbers instead of a ruler.

---

## Real and virtual images

An object nearer to a concave mirror than $F$ has no real image. The rays leaving it diverge too steeply for the mirror to bring back together in front of it. After reflection they still diverge, only less steeply. Extended backward, behind the mirror, those diverging rays meet at a point no light has reached. This is a **virtual image**: upright, larger than the object, and impossible to catch on a screen, because nothing is really there.

```figure
caption: Locating the image of an object inside F
steps:
  - graph:
      domain: [-5, 3]
      segments:
        - from: [0, -2.5]
          to: [0, 2.5]
          label: mirror
        - from: [-1, 0]
          to: [-1, 1]
          arrow: true
          label: object
      points:
        - at: [-2, 0]
          label: F
        - at: [-4, 0]
          label: C
    note: The same concave mirror, with the object now standing inside its focal point $F$.
  - graph:
      domain: [-5, 3]
      segments:
        - from: [0, -2.5]
          to: [0, 2.5]
          label: mirror
        - from: [-1, 0]
          to: [-1, 1]
          arrow: true
          label: object
        - from: [-1, 1]
          to: [0, 1]
          arrow: true
          color: a
          label: parallel ray
        - from: [0, 1]
          to: [-2, 0]
          arrow: true
          color: a
        - from: [0, 1]
          to: [2, 2]
          arrow: true
          dashed: true
          color: a
        - from: [-1, 1]
          to: [0, 1.3]
          arrow: true
          color: b
          label: ray aimed at C
        - from: [0, 1.3]
          to: [2, 2]
          arrow: true
          dashed: true
          color: b
        - from: [2, 0]
          to: [2, 2]
          arrow: true
          dashed: true
          label: image
      points:
        - at: [-2, 0]
          label: F
        - at: [-4, 0]
          label: C
    note: The ray parallel to the axis reflects through $F$ and keeps diverging. The ray aimed at $C$ reflects straight back along itself. The solid rays never cross. Extended backward behind the mirror (dashed), both meet at the same point, upright and enlarged.
```

Every image a convex mirror forms is this kind, whatever the object's distance. Its surface diverges the rays, so reflected rays from any object never converge in front of the mirror. Only their backward extensions meet, behind it.

```figure
caption: A convex mirror's image
steps:
  - graph:
      domain: [-7, 7]
      segments:
        - from: [0, -3.5]
          to: [0, 3.5]
          label: mirror
        - from: [-6, 0]
          to: [-6, 3]
          arrow: true
          label: object
      points:
        - at: [3, 0]
          label: F
        - at: [6, 0]
          label: C
    note: A convex mirror, with an object in front of it.
  - graph:
      domain: [-7, 7]
      segments:
        - from: [0, -3.5]
          to: [0, 3.5]
          label: mirror
        - from: [-6, 0]
          to: [-6, 3]
          arrow: true
          label: object
        - from: [-6, 3]
          to: [0, 3]
          arrow: true
          color: a
          label: parallel ray
        - from: [0, 3]
          to: [-1, 4]
          arrow: true
          color: a
        - from: [0, 3]
          to: [2, 1]
          arrow: true
          dashed: true
          color: a
        - from: [-6, 3]
          to: [0, 1.5]
          arrow: true
          color: b
          label: ray aimed at C
        - from: [0, 1.5]
          to: [2, 1]
          arrow: true
          dashed: true
          color: b
        - from: [2, 0]
          to: [2, 1]
          arrow: true
          dashed: true
          label: image
      points:
        - at: [3, 0]
          label: F
        - at: [6, 0]
          label: C
    note: The ray parallel to the axis reflects as though it had come from $F$, and diverges away from the mirror. The ray aimed at $C$ reflects straight back. Both diverge in front of the mirror and meet only backward, behind it, upright and smaller than the object.
```

A convex mirror's image is always virtual, upright, and diminished, whatever the object's distance. A concave mirror reaches a virtual image only for an object inside its focal length. Whether an image is real or virtual is the first thing a ray diagram settles, and the rest follows. Real images always form in front of the mirror and are always inverted. Virtual images always form behind it and are always upright.

```practice
caption: real and virtual images
questions:
  - ask: State whether a convex mirror can ever form a real image, and explain your answer in terms of how it reflects parallel rays.
    grade: achieved
    working:
      - note: No.
      - note: A convex mirror diverges every ray it reflects, so reflected rays never converge in front of it. Only their backward extensions meet, behind the mirror, which is a virtual image.
  - ask: A dressing-table mirror held close to a face produces an enlarged, upright image of it. State whether the image is real or virtual, and whether the mirror is concave or convex.
    grade: merit
    working:
      - note: Virtual.
      - note: A convex mirror only ever produces a diminished image, so an enlarged image must come from a concave mirror, with the face inside its focal length.
```

---

## The mirror equation and magnification

A ray diagram places an image only as accurately as it is drawn. One equation gives the same answer as a number: $\dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}$. It relates the focal length $f$, the object distance $d_o$ and the image distance $d_i$. The same equation must serve both mirrors and both kinds of image, so fix its signs before you use it. The object distance $d_o$ is always positive. The image distance $d_i$ is positive for a real image, in front of the mirror, and negative for a virtual image, behind it. The focal length $f$ is positive for a concave mirror, whose focal point is in front of it, and negative for a convex mirror, whose focal point is behind.

```figure
caption: The mirror equation
steps:
  - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
    note: $d_o$ is always positive. $d_i$ is positive for a real image, negative for a virtual one. $f$ is positive for a concave mirror, negative for a convex one.
```

```figure
caption: A real image
steps:
  - math: f = 20\ \text{cm} \qquad d_o = 30\ \text{cm}
    note: A concave mirror of focal length $20\ \text{cm}$. An object stands $30\ \text{cm}$ from it, beyond $f$ but inside $2f$.
  - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
  - math: \dfrac{1}{20} = \dfrac{1}{30} + \dfrac{1}{d_i}
    note: Substitute before rearranging.
  - math: d_i = 60\ \text{cm}
    note: Positive, so the image is real, forming in front of the mirror.
```

Magnification compares the image's height with the object's, and follows the same distances: $m = \dfrac{d_i}{d_o} = \dfrac{h_i}{h_o}$. Its sign always matches the sign of $d_i$, positive for a real image and negative for a virtual one. That sign says nothing about orientation on its own. Orientation follows from real or virtual, as the previous section established. A real image is always inverted. A virtual image is always upright. The sign of $m$ says only which of the two the image is. The magnitude gives the size: larger than $1$ for an enlarged image, smaller than $1$ for a diminished one.

```figure
caption: A virtual image
steps:
  - math: f = 20\ \text{cm} \qquad d_o = 12\ \text{cm}
    note: The same mirror, held $12\ \text{cm}$ from a face, inside its focal length.
  - math: \dfrac{1}{20} = \dfrac{1}{12} + \dfrac{1}{d_i}
  - math: d_i = -30\ \text{cm}
    note: Negative, so the image is virtual, forming behind the mirror.
  - math: m = \dfrac{d_i}{d_o} = \dfrac{-30}{12} = -2.5
    note: Magnitude $2.5$. The image is two and a half times the height of the face. It is virtual, so it is upright.
```

```practice
caption: the mirror equation
questions:
  - ask: An object stands $40\ \text{cm}$ from a concave mirror of focal length $15\ \text{cm}$. Calculate the image distance.
    grade: achieved
    working:
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
        note: The mirror equation, with the object distance and the focal length both known.
      - math: \dfrac{1}{15} = \dfrac{1}{40} + \dfrac{1}{d_i}
      - math: d_i = 24\ \text{cm}
  - ask: A convex mirror fitted at a blind driveway corner has a focal length of $2.0\ \text{m}$. A ute parked $6.0\ \text{m}$ from it forms an image. Calculate the image distance and the magnification.
    grade: merit
    working:
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
      - math: \dfrac{1}{-2.0} = \dfrac{1}{6.0} + \dfrac{1}{d_i}
        note: The convex focal length is substituted as negative.
      - math: d_i = -1.5\ \text{m}
      - math: m = \dfrac{d_i}{d_o} = \dfrac{-1.5}{6.0} = -0.25
        note: Diminished to a quarter of the ute's height, and virtual, so upright, as every convex image is.
```

---

## Practice

```practice
questions:
  - ask: A torch's parabolic reflector, treated as a concave mirror, has a focal length of $18\ \text{cm}$. State its radius of curvature.
    grade: achieved
    working:
      - math: R = 2f = 2 \times 18
      - math: R = 36\ \text{cm}
  - ask: State what is meant by a real image, and explain why a real image can be shown on a screen while a virtual image cannot.
    grade: achieved
    from: "2023"
    working:
      - note: A real image forms where the reflected rays actually cross, in front of the mirror.
      - note: Light really arrives at that point, so a screen held there catches it. A virtual image is where the rays only appear to come from, behind the mirror, and no light reaches it.
  - ask: An object stands exactly at the centre of curvature of a concave mirror. State the three properties of its image, and where it forms.
    grade: achieved
    from: "2024"
    working:
      - note: Real, inverted, and the same size as the object.
      - note: The image forms at the centre of curvature too, the same distance from the mirror as the object.
  - ask: An object $4.0\ \text{cm}$ tall stands $20\ \text{cm}$ from a concave mirror. Its image forms $40\ \text{cm}$ from the mirror. Calculate the magnification and the height of the image.
    grade: achieved
    working:
      - math: m = \dfrac{d_i}{d_o} = \dfrac{40}{20} = 2.0
      - math: h_i = m \times h_o = 2.0 \times 4.0
      - math: h_i = 8.0\ \text{cm}
  - ask: A large curved mirror in a fitting room produces an enlarged, upright image of whoever stands in front of it, however close they stand. State whether the mirror is concave or convex, and state the third property of the image, besides enlarged and upright.
    grade: merit
    from: "2024"
    working:
      - note: Concave.
      - note: A convex mirror only ever produces a diminished image, so an enlarged image rules it out.
      - note: The image is virtual.
      - note: An enlarged, upright image from a concave mirror only forms for an object inside the focal length, and that image is always virtual.
  - ask: A concave shaving mirror has a focal length of $30\ \text{cm}$. A face held $18\ \text{cm}$ from the mirror sees its own image. Calculate the image distance, and state whether the image is real or virtual and whether it is upright or inverted.
    grade: merit
    working:
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
      - math: \dfrac{1}{30} = \dfrac{1}{18} + \dfrac{1}{d_i}
      - math: d_i = -45\ \text{cm}
      - note: Negative, so the image is virtual. A virtual image is always upright.
  - ask: Explain why a convex mirror always forms a virtual, upright, diminished image, whatever the distance of the object in front of it.
    grade: merit
    working:
      - note: A convex mirror's surface diverges every ray it reflects, and spreads rays apart instead of bringing them together.
      - note: Reflected rays therefore never converge in front of the mirror, at any object distance. Only their backward extensions meet, behind the mirror. That is by definition a virtual image, and virtual images are always upright.
      - note: Diverging rays traced backward always meet closer to the mirror than the object stands in front of it, so the image is always smaller than the object.
  - ask: A parabolic mirror used in a school science display has a radius of curvature of $3.0\ \text{m}$ and forms a real image $2.4\ \text{m}$ from the mirror. Calculate the object distance, and the magnification of the image.
    grade: excellence
    working:
      - math: f = \dfrac{R}{2} = \dfrac{3.0}{2} = 1.5\ \text{m}
        note: The focal length is not given. Find it from the radius before you use the mirror equation.
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
      - math: \dfrac{1}{1.5} = \dfrac{1}{d_o} + \dfrac{1}{2.4}
      - math: d_o = 4.0\ \text{m}
      - math: m = \dfrac{d_i}{d_o} = \dfrac{2.4}{4.0} = 0.60
  - ask: A dentist holds a small concave mirror close to a tooth, seeing an enlarged image of it. Explain why the image is enlarged, and explain what would happen to the image if the mirror were slowly pulled back until it was well beyond its focal length from the tooth.
    grade: excellence
    working:
      - note: Held closer than the focal length, the mirror forms a virtual image. A virtual image from a concave mirror is always upright and larger than the object. The closer the tooth is to the focal point, the more enlarged the image.
      - note: Pulled back past the focal length, the mirror forms a real image instead of a virtual one.
      - note: A real image is always inverted, so the dentist would see the tooth flip upside down as the mirror crosses the focal length.
  - ask: A convex mirror has a focal length of $25\ \text{cm}$. An object is placed $100\ \text{cm}$ from it. Calculate the image distance and the magnification, and state the three properties of the image.
    grade: excellence
    working:
      - math: \dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}
      - math: \dfrac{1}{-25} = \dfrac{1}{100} + \dfrac{1}{d_i}
        note: The convex focal length is negative before it is substituted.
      - math: d_i = -20\ \text{cm}
      - math: m = \dfrac{d_i}{d_o} = \dfrac{-20}{100} = -0.20
      - note: Virtual, upright, and diminished to a fifth of the object's height.
```

---

## Summary

A curved mirror's image is found by construction or by calculation. Both start from the same two points: the focal point $F$, half the radius of curvature from the mirror, and the centre of curvature $C$. Any two of the three principal rays locate the image exactly. A ray parallel to the axis reflects through $F$. A ray through $F$ reflects parallel. A ray through $C$ reflects straight back. Where those rays actually cross, the image is real: in front of the mirror, and always inverted. Where only their backward extensions meet, it is virtual: behind the mirror, and always upright. A concave mirror gives either, depending on whether the object is inside its focal length. A convex mirror gives only the virtual case, at any distance.

The mirror equation, $\dfrac{1}{f} = \dfrac{1}{d_o} + \dfrac{1}{d_i}$, and the magnification, $m = \dfrac{d_i}{d_o} = \dfrac{h_i}{h_o}$, replace the ray diagram with a substitution. Apply the sign convention first: $d_o$ always positive, $d_i$ positive for a real image and negative for a virtual one, $f$ positive for a concave mirror and negative for a convex one.

B4 turns from mirrors to lenses. It reuses the same equation, the same magnification, the same sign convention, and the same three principal rays. Only the device changes: a lens that refracts instead of a surface that reflects.
