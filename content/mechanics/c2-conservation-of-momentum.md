# C2—Conservation of momentum

---

The previous lesson, C1, found how a force changes the momentum of one object: $\Delta p = F\Delta t$. In a collision, two objects touch and each pushes on the other. Each of those two forces changes the momentum of one object. This lesson asks what happens to the momentum of the pair. The answer covers every collision and explosion problem in the standard with one calculation.

Two objects meet in one of three ways. They join and move off as one object. They bounce apart, and each keeps its own velocity. Or they start joined and fly apart. All three cases are examined along a single line. All three use one equation: the total momentum before equals the total momentum after, provided no outside force acts on the pair.

---

## Conservation of momentum

When two objects collide, each pushes on the other. The two forces are equal in size and opposite in direction at every instant of the contact. The contact lasts the same time for both objects. So the two impulses, $F\Delta t$, are also equal in size and opposite in direction. Each impulse is the change in momentum of one object.

```figure
caption: Why the total does not change
steps:
  - math: F_{on1} = -F_{on2}
    note: Object 2 pushes on object 1, and object 1 pushes on object 2, with equal and opposite force throughout the contact.
  - math: F_{on1}\Delta t = -F_{on2}\Delta t
    note: The contact lasts the same time $\Delta t$ for both objects.
  - math: \Delta p_1 = -\Delta p_2
    note: Each side is an impulse, $F\Delta t$, which equals a change in momentum. The two changes in momentum are equal and opposite.
  - math: \Delta p_1 + \Delta p_2 = 0
    note: The two changes cancel. The pair's total momentum after the collision is the same as before it.
```

The total momentum of the pair is the sum of the two momenta, with their signs. Conservation of momentum means that this total does not change. The total immediately after the collision equals the total immediately before it, provided no outside force acts on the pair. Number the two objects 1 and 2. Mark a velocity before the collision with $i$ and a velocity after it with $f$. In symbols, the law is

$m_1v_{1i} + m_2v_{2i} = m_1v_{1f} + m_2v_{2f}$

For a single object, one direction is chosen as positive. With two objects, the same direction must be positive for both. Take movement to the right as positive. An object moving right has a positive velocity and a positive momentum. An object moving left has a negative velocity and a negative momentum. A momentum is a size and a direction together. Each momentum in the total must keep its sign, positive or negative.

The 2025 examiner's report names the error this produces: candidates "confused momentum with impulse, and sometimes did not recognise momentum as a vector quantity." Always write the sign, positive or negative, with a momentum.

One equation covers every collision and explosion in this lesson: the total momentum before equals the total momentum after. Only the number of unknown velocities changes from one case to the next. In a question, write the total momentum before, write the total momentum after, set the two equal, and solve for the unknown.

```practice
caption: conservation
questions:
  - ask: A $0.350\ \text{kg}$ bowl moving at $2.4\ \text{m s}^{-1}$ strikes a second, stationary $0.350\ \text{kg}$ bowl. Calculate the total momentum of the pair immediately before the collision, and state the total momentum immediately after, with a reason.
    grade: achieved
    working:
      - math: p_i = m_1v_{1i} + m_2v_{2i}
      - math: p_i = 0.350(2.4) + 0.350(0) = 0.84\ \text{kg m s}^{-1}
      - math: p_f = 0.84\ \text{kg m s}^{-1}
        note: Momentum is conserved because no outside force acts on the pair, so the total does not change.
  - ask: A $0.500\ \text{kg}$ hockey ball moving at $3.0\ \text{m s}^{-1}$ strikes a second, stationary $0.500\ \text{kg}$ ball. Calculate the total momentum of the pair immediately before the collision, and state the total momentum immediately after, with a reason.
    grade: achieved
    working:
      - math: p_i = m_1v_{1i} + m_2v_{2i}
      - math: p_i = 0.500(3.0) + 0.500(0) = 1.5\ \text{kg m s}^{-1}
      - math: p_f = 1.5\ \text{kg m s}^{-1}
        note: Momentum is conserved because no outside force acts on the pair, so the total does not change.
  - ask: A bowl rolls across a bowling green and strikes a second, stationary bowl. Friction between the bowls and the green is small enough to ignore. Explain why the total momentum of the two bowls is the same immediately before and immediately after the collision.
    grade: merit
    working:
      - note: No outside force acts on the pair, so the only forces involved are the two bowls pushing on each other.
      - note: Those two forces are equal and opposite, and act for the same contact time. So the changes in momentum they cause are equal and opposite.
      - note: The changes cancel, so the pair's total momentum after the collision equals the total before it.
  - ask: Two supermarket trolleys roll toward each other across a car park and collide. Friction between the trolleys and the ground is small enough to ignore. Explain why the total momentum of the two trolleys is the same immediately before and immediately after the collision.
    grade: merit
    working:
      - note: No outside force acts on the pair, so the only forces involved are the two trolleys pushing on each other.
      - note: Those two forces are equal and opposite, and act for the same contact time. So the changes in momentum they cause are equal and opposite.
      - note: The changes cancel, so the pair's total momentum after the collision equals the total before it.
```

---

## Collisions that couple

In a coupling collision, the two objects join and move on as one: a tackle, two carriages that lock together, a dart in a board. After the collision there is one object. Its mass is $m_1+m_2$, and it moves at one velocity $v_f$. So the two final velocities $v_{1f}$ and $v_{2f}$ are the same value, and the general equation becomes

$m_1v_{1i} + m_2v_{2i} = (m_1+m_2)v_f$

```figure
caption: A coupling collision
steps:
  - math: m_1 = 600\ \text{kg} \qquad v_{1i} = 1.5\ \text{m s}^{-1}
    note: A loaded trolley moving down a packhouse aisle, catching up to a slower trolley ahead of it.
  - math: m_2 = 900\ \text{kg} \qquad v_{2i} = 0.50\ \text{m s}^{-1}
    note: The second trolley, moving the same way.
  - math: 600(1.5) + 900(0.50) = (600+900)v_f
    note: Both trolleys move the same direction, so both terms on the left are positive.
  - math: 1350 = 1500v_f
  - math: v_f = 0.90\ \text{m s}^{-1}
    note: Slower than the first trolley and faster than the second. The coupled pair moves at a speed between the two.
```

The coupled trolleys move slower than the first trolley was moving, and faster than the second. The total momentum has not changed. The total kinetic energy has decreased. A coupling collision generally converts some kinetic energy into heat, sound and deformation as the objects join. The next lesson calculates how much kinetic energy is lost.

When both objects move the same way, the coupled pair moves that way too. When the two objects move toward each other, the direction of the pair is part of the answer.

```figure
caption: A head-on coupling collision
steps:
  - math: m_1 = 400\ \text{kg} \qquad v_{1i} = 3.0\ \text{m s}^{-1}
    note: A trolley moving to the right along a packhouse aisle. Right is positive.
  - math: m_2 = 600\ \text{kg} \qquad v_{2i} = -1.5\ \text{m s}^{-1}
    note: A heavier trolley moving to the left, toward the first. Left is negative.
  - math: 400(3.0) + 600(-1.5) = (400+600)v_f
    note: Each momentum keeps its sign in the total.
  - math: 1200 - 900 = 1000v_f
    note: The two momenta partly cancel. The total is positive, so the pair moves to the right.
  - math: v_f = 0.30\ \text{m s}^{-1}\ \text{to the right}
    note: The lighter trolley had the larger momentum, so the pair moves in its direction. The heavier trolley reverses.
```

The coupled pair moves in the direction of the larger initial momentum. The direction depends on momentum, not on mass alone and not on speed alone. The heavier trolley reverses here because its momentum, $900\ \text{kg m s}^{-1}$, is smaller than the lighter trolley's $1200\ \text{kg m s}^{-1}$. If the two momenta are equal in size and opposite in direction, the total is zero, and the coupled pair stops.

The equation gives the direction. Write each initial momentum with its sign, add the two, and divide by the combined mass. A positive $v_f$ means the pair moves in the positive direction. A negative $v_f$ means the pair moves the opposite way. State the direction in the answer, in words.

A coupling collision has the fewest unknowns. There is one final velocity, shared by both objects. Write the total momentum before, set it equal to $(m_1+m_2)v_f$, and solve.

```practice
caption: coupling
questions:
  - ask: A $20\ \text{kg}$ trolley moving at $3.0\ \text{m s}^{-1}$ collides with a stationary $40\ \text{kg}$ trolley, and the two couple together. Calculate their common velocity after the collision.
    grade: achieved
    working:
      - math: m_1v_{1i} + m_2v_{2i} = (m_1+m_2)v_f
        note: The two trolleys couple, so one final velocity serves for both.
      - math: 20(3.0) + 40(0) = (20+40)v_f
      - math: 60 = 60v_f
      - math: v_f = 1.0\ \text{m s}^{-1}
  - ask: A $30\ \text{kg}$ trolley moving at $6.0\ \text{m s}^{-1}$ collides with a stationary $60\ \text{kg}$ trolley, and the two couple together. Calculate their common velocity after the collision.
    grade: achieved
    working:
      - math: m_1v_{1i} + m_2v_{2i} = (m_1+m_2)v_f
      - math: 30(6.0) + 60(0) = (30+60)v_f
      - math: 180 = 90v_f
      - math: v_f = 2.0\ \text{m s}^{-1}
  - ask: State whether the total kinetic energy of two trolleys is the same, greater, or less immediately after a coupling collision than it was immediately before it, and give a reason.
    grade: achieved
    working:
      - note: The total kinetic energy immediately after a coupling collision is less than the total immediately before it.
      - note: A coupling collision generally converts some kinetic energy into heat, sound and deformation as the objects join, even though momentum is conserved.
  - ask: A $25\ \text{kg}$ trolley moving at $v$ collides with a stationary $75\ \text{kg}$ trolley, and the two couple together and move off at $0.80\ \text{m s}^{-1}$. Calculate $v$.
    grade: merit
    working:
      - math: m_1v_{1i} + m_2v_{2i} = (m_1+m_2)v_f
      - math: 25v + 75(0) = (25+75)(0.80)
        note: The final combined momentum is known, so rearrange the equation for the unknown initial velocity.
      - math: 25v = 80
      - math: v = 3.2\ \text{m s}^{-1}
  - ask: A $40\ \text{kg}$ trolley moving at $v$ collides with a stationary $60\ \text{kg}$ trolley, and the two couple together and move off at $1.6\ \text{m s}^{-1}$. Calculate $v$.
    grade: merit
    working:
      - math: m_1v_{1i} + m_2v_{2i} = (m_1+m_2)v_f
      - math: 40v + 60(0) = (40+60)(1.6)
        note: The final combined momentum is known, so rearrange the equation for the unknown initial velocity.
      - math: 40v = 160
      - math: v = 4.0\ \text{m s}^{-1}
  - ask: A $50\ \text{kg}$ trolley moving at $2.0\ \text{m s}^{-1}$ to the right collides head-on with a $30\ \text{kg}$ trolley moving at $4.0\ \text{m s}^{-1}$ to the left, and the two couple together. Calculate their common velocity after the collision, stating its direction.
    grade: merit
    working:
      - math: m_1v_{1i} + m_2v_{2i} = (m_1+m_2)v_f
      - math: 50(2.0) + 30(-4.0) = (50+30)v_f
        note: Right is positive, so the trolley moving left enters as a negative velocity.
      - math: 100 - 120 = 80v_f
      - math: v_f = -0.25\ \text{m s}^{-1}
      - math: v_f = 0.25\ \text{m s}^{-1}\ \text{to the left}
        note: Negative, so the pair moves to the left. The lighter trolley had the larger momentum.
  - ask: A $1200\ \text{kg}$ car travelling east at $5.0\ \text{m s}^{-1}$ collides head-on with a $1800\ \text{kg}$ car travelling west at $4.0\ \text{m s}^{-1}$, and the two lock together. Calculate their common velocity immediately after the collision, stating its direction.
    grade: merit
    working:
      - math: m_1v_{1i} + m_2v_{2i} = (m_1+m_2)v_f
      - math: 1200(5.0) + 1800(-4.0) = (1200+1800)v_f
        note: East is positive, so the car travelling west enters as a negative velocity.
      - math: 6000 - 7200 = 3000v_f
      - math: v_f = -0.40\ \text{m s}^{-1}
      - math: v_f = 0.40\ \text{m s}^{-1}\ \text{west}
        note: Negative, so the pair moves west. The heavier car had the larger momentum.
  - ask: A $2.0\ \text{kg}$ trolley moving at $3.0\ \text{m s}^{-1}$ collides head-on with a $4.0\ \text{kg}$ trolley moving at $1.0\ \text{m s}^{-1}$ the opposite way, and the two couple together. Without calculating the final velocity, state the direction the coupled pair moves, and explain why.
    grade: merit
    working:
      - note: The total momentum of the pair is conserved, and each momentum carries its sign. The pair moves in the direction of the total momentum before the collision.
      - math: p_1 = 2.0(3.0) = 6.0\ \text{kg m s}^{-1} \qquad p_2 = 4.0(-1.0) = -4.0\ \text{kg m s}^{-1}
        note: The lighter trolley's momentum is larger in size, so the total is positive.
      - note: The pair moves in the direction the $2.0\ \text{kg}$ trolley was moving. The heavier trolley had the smaller momentum, so it reverses.
  - ask: A $60\ \text{kg}$ player running at $2.0\ \text{m s}^{-1}$ collides head-on with a $40\ \text{kg}$ player running at $3.0\ \text{m s}^{-1}$ the opposite way, and the two hold onto each other. Calculate their velocity immediately after the collision, and explain the result.
    grade: merit
    working:
      - math: m_1v_{1i} + m_2v_{2i} = (m_1+m_2)v_f
      - math: 60(2.0) + 40(-3.0) = (60+40)v_f
      - math: 120 - 120 = 100v_f
      - math: v_f = 0
        note: The two momenta are equal in size and opposite in direction, so the total momentum is zero. The pair stops at the point of collision.
```

---

## Collisions that rebound

In a rebounding collision, the two objects stay separate after they collide: a ball off a wall, one trolley bouncing back from another. Each object keeps its own final velocity. The two final velocities can differ from each other and from the initial velocities. So the general equation keeps all four velocities:

$m_1v_{1i} + m_2v_{2i} = m_1v_{1f} + m_2v_{2f}$

Usually three of the four velocities are known. Substitute the three known values and solve for the fourth. An object that rebounds reverses its direction. Its velocity changes sign, so a rebound velocity enters the equation as a negative number. A final velocity that comes out negative means the object now moves opposite to the positive direction. State the direction in the answer, in words.

```figure
caption: A rebounding collision
steps:
  - math: m_1 = 1.0\ \text{kg} \qquad v_{1i} = 5.0\ \text{m s}^{-1} \qquad m_2 = 4.0\ \text{kg} \qquad v_{2i} = 0
    note: A trolley moving right strikes a second, stationary trolley.
  - math: v_{1f} = -1.0\ \text{m s}^{-1}
    note: The first trolley bounces back, so its velocity is now negative.
  - math: 1.0(5.0) + 4.0(0) = 1.0(-1.0) + 4.0v_{2f}
  - math: 5.0 = -1.0 + 4.0v_{2f}
  - math: v_{2f} = 1.5\ \text{m s}^{-1}
    note: Positive, so the second trolley moves off in the direction the first one was originally travelling.
```

A rebounding collision uses the same equation as a coupling collision. The same total momentum is shared between two final velocities instead of one. Each answer has a sign, positive or negative, as well as a size. The sign gives the direction.

```practice
caption: rebounding
questions:
  - ask: A $2.0\ \text{kg}$ trolley moving at $5.0\ \text{m s}^{-1}$ collides with a stationary $3.0\ \text{kg}$ trolley and bounces back at $1.0\ \text{m s}^{-1}$. Calculate the velocity of the $3.0\ \text{kg}$ trolley after the collision.
    grade: achieved
    working:
      - math: m_1v_{1i} + m_2v_{2i} = m_1v_{1f} + m_2v_{2f}
        note: The trolleys bounce apart, so each keeps its own final velocity. Use the general form.
      - math: 2.0(5.0) + 3.0(0) = 2.0(-1.0) + 3.0v_{2f}
      - math: 10 = -2.0 + 3.0v_{2f}
      - math: v_{2f} = 4.0\ \text{m s}^{-1}
  - ask: A $3.0\ \text{kg}$ trolley moving at $4.0\ \text{m s}^{-1}$ collides with a stationary $6.0\ \text{kg}$ trolley and bounces back at $1.0\ \text{m s}^{-1}$. Calculate the velocity of the $6.0\ \text{kg}$ trolley after the collision.
    grade: achieved
    working:
      - math: m_1v_{1i} + m_2v_{2i} = m_1v_{1f} + m_2v_{2f}
      - math: 3.0(4.0) + 6.0(0) = 3.0(-1.0) + 6.0v_{2f}
      - math: 12 = -3.0 + 6.0v_{2f}
      - math: v_{2f} = 2.5\ \text{m s}^{-1}
  - ask: A $0.50\ \text{kg}$ ball moving at $4.0\ \text{m s}^{-1}$ to the right collides head-on with a $0.30\ \text{kg}$ ball moving at $2.0\ \text{m s}^{-1}$ to the left. After the collision the $0.50\ \text{kg}$ ball moves at $1.0\ \text{m s}^{-1}$ to the right. Calculate the velocity of the $0.30\ \text{kg}$ ball after the collision, stating its direction.
    grade: merit
    working:
      - math: m_1v_{1i} + m_2v_{2i} = m_1v_{1f} + m_2v_{2f}
      - math: 0.50(4.0) + 0.30(-2.0) = 0.50(1.0) + 0.30v_{2f}
        note: Right is positive, so the ball moving left enters as a negative velocity.
      - math: 1.4 = 0.50 + 0.30v_{2f}
      - math: v_{2f} = 3.0\ \text{m s}^{-1}\ \text{to the right}
  - ask: A $0.80\ \text{kg}$ ball moving at $3.0\ \text{m s}^{-1}$ to the right collides head-on with a $0.20\ \text{kg}$ ball moving at $4.0\ \text{m s}^{-1}$ to the left. After the collision the $0.80\ \text{kg}$ ball moves at $1.0\ \text{m s}^{-1}$ to the right. Calculate the velocity of the $0.20\ \text{kg}$ ball after the collision, stating its direction.
    grade: merit
    working:
      - math: m_1v_{1i} + m_2v_{2i} = m_1v_{1f} + m_2v_{2f}
      - math: 0.80(3.0) + 0.20(-4.0) = 0.80(1.0) + 0.20v_{2f}
        note: Right is positive, so the ball moving left enters as a negative velocity.
      - math: 1.6 = 0.80 + 0.20v_{2f}
      - math: v_{2f} = 4.0\ \text{m s}^{-1}\ \text{to the right}
```

---

## Explosions and recoil

In an explosion, two objects start joined, or moving together, and then separate. A person steps off a boat, a shell bursts, a spring pushes two trolleys apart. The equation does not change: the total momentum before equals the total momentum after. If the pair starts at rest, the total momentum before is zero. So the total momentum after is also zero, and the two objects have equal and opposite momenta:

$0 = m_1v_{1f} + m_2v_{2f}$

Recoil is the motion of one object backward as the other object moves forward. The two objects move in opposite directions.

```figure
caption: Recoil from rest
steps:
  - math: m_{person} = 70\ \text{kg} \qquad v_{person} = 1.5\ \text{m s}^{-1}
    note: A person steps off a stationary jet boat onto the jetty.
  - math: m_{boat} = 300\ \text{kg}
    note: Both the person and the boat are at rest before the step, so the total momentum before is zero.
  - math: 0 = 70(1.5) + 300v_{boat}
  - math: v_{boat} = -0.35\ \text{m s}^{-1}
    note: Negative, so the boat moves away from the jetty as the person steps onto the jetty.
```

An explosion is a coupling collision in reverse. Before the explosion, the pair has one velocity. After it, each object has its own velocity. The same equation and the same sign convention apply. Write the total momentum before, often zero, set it equal to $m_1v_{1f} + m_2v_{2f}$, and solve for the unknown velocity.

```practice
caption: explosions and recoil
questions:
  - ask: Two students, standing together at rest on skateboards, push off each other. The $45\ \text{kg}$ student moves off at $2.0\ \text{m s}^{-1}$. Calculate the velocity of the $60\ \text{kg}$ student.
    grade: achieved
    working:
      - math: 0 = m_1v_{1f} + m_2v_{2f}
        note: The two students start at rest together, so the total momentum before the push is zero.
      - math: 0 = 45(2.0) + 60v_2
      - math: v_2 = -1.5\ \text{m s}^{-1}
        note: Negative, so the $60\ \text{kg}$ student moves off the opposite way to the $45\ \text{kg}$ student.
  - ask: Two friends, standing together at rest on a floating pontoon, push off each other. The $50\ \text{kg}$ friend moves off at $1.8\ \text{m s}^{-1}$. Calculate the velocity of the $75\ \text{kg}$ friend.
    grade: achieved
    working:
      - math: 0 = m_1v_{1f} + m_2v_{2f}
      - math: 0 = 50(1.8) + 75v_2
      - math: v_2 = -1.2\ \text{m s}^{-1}
        note: Negative, so the $75\ \text{kg}$ friend moves off the opposite way to the $50\ \text{kg}$ friend.
  - ask: A $2.0\ \text{kg}$ firework shell is momentarily at rest at the top of its flight when it bursts into two fragments that fly apart along the same line. The $1.2\ \text{kg}$ fragment moves off at $10\ \text{m s}^{-1}$. Calculate the velocity of the $0.80\ \text{kg}$ fragment.
    grade: merit
    working:
      - math: 0 = m_1v_{1f} + m_2v_{2f}
      - math: 0 = 1.2(10) + 0.80v_2
      - math: v_2 = -15\ \text{m s}^{-1}
        note: The $0.80\ \text{kg}$ fragment moves off opposite to the $1.2\ \text{kg}$ fragment, and faster, because it carries the same momentum in a smaller mass.
  - ask: A $3.0\ \text{kg}$ model rocket is momentarily at rest at the top of its flight when it splits into two parts along the same line. The $1.0\ \text{kg}$ nose cone moves off at $12\ \text{m s}^{-1}$. Calculate the velocity of the $2.0\ \text{kg}$ body.
    grade: merit
    working:
      - math: 0 = m_1v_{1f} + m_2v_{2f}
      - math: 0 = 1.0(12) + 2.0v_2
      - math: v_2 = -6.0\ \text{m s}^{-1}
        note: The $2.0\ \text{kg}$ body moves off opposite to the nose cone, and slower, because it carries the same momentum in a larger mass.
  - ask: Two coupled wagons of kiwifruit crates, total mass $2000\ \text{kg}$, roll along a level track at $2.0\ \text{m s}^{-1}$. Friction between the wagons and the track is small enough to ignore. A spring-loaded coupling releases, and the $1500\ \text{kg}$ wagon slows to $1.0\ \text{m s}^{-1}$ while the $500\ \text{kg}$ wagon speeds up. Calculate the velocity of the $500\ \text{kg}$ wagon after the coupling releases.
    grade: excellence
    working:
      - math: p_i = mv = 2000(2.0) = 4000\ \text{kg m s}^{-1}
        note: Find the total momentum before the release first, from the two wagons moving together.
      - math: p_i = m_1v_{1f} + m_2v_{2f}
        note: The release is an explosion, so the total after it equals the total before it.
      - math: 4000 = 1500(1.0) + 500v_2
      - math: v_2 = 5.0\ \text{m s}^{-1}
```

---

## Practice

```practice
questions:
  - ask: A $60\ \text{kg}$ netball player running at $3.0\ \text{m s}^{-1}$ collides with a stationary $60\ \text{kg}$ player, and the two fall to the ground together. Calculate their common velocity immediately after the collision.
    grade: achieved
    working:
      - math: m_1v_{1i} + m_2v_{2i} = (m_1+m_2)v_f
      - math: 60(3.0) + 60(0) = (60+60)v_f
      - math: v_f = 1.5\ \text{m s}^{-1}
  - ask: A $55\ \text{kg}$ canoeist steps from a stationary $40\ \text{kg}$ kayak onto a jetty at $1.6\ \text{m s}^{-1}$. Calculate the velocity of the kayak immediately after, stating its direction.
    grade: achieved
    working:
      - math: 0 = m_1v_{1f} + m_2v_{2f}
      - math: 0 = 55(1.6) + 40v_{kayak}
      - math: v_{kayak} = -2.2\ \text{m s}^{-1}
        note: Negative, so the kayak moves away from the jetty as the canoeist steps off.
  - ask: Two players collide and hold onto each other. State the physical quantity that is assumed to be conserved during the collision, and the condition under which it is conserved.
    grade: achieved
    from: "2023"
    working:
      - note: The total momentum of the two players.
      - note: It is conserved provided no outside force acts on the pair during the collision, so that the only forces are the two players pushing on each other.
  - ask: Explain why using momentum to study a collision is more useful than using kinetic energy.
    grade: merit
    from: "2025"
    working:
      - note: Momentum is conserved for the pair whenever no outside force acts, whatever happens during the collision itself.
      - note: Kinetic energy is often converted to heat, sound, or deformation as the objects collide, so it is not conserved the same way.
      - note: Momentum therefore gives a relationship that holds for every collision, so it is the more useful quantity.
  - ask: Two ice skaters of different mass stand together at rest, then push off each other. Use conservation of momentum to explain why they move off in opposite directions, and why the lighter skater moves faster.
    grade: merit
    working:
      - math: 0 = m_1v_{1f} + m_2v_{2f}
        note: The pair starts at rest, so the total momentum before the push is zero, and the total after must be zero too.
      - note: Two momenta add to zero only if they are equal in size and opposite in sign, one positive and one negative, so the skaters move in opposite directions.
      - note: The two momenta have the same size. The lighter skater carries that momentum in a smaller mass, so their velocity is larger.
  - ask: A $400\ \text{kg}$ dodgem car moving at $2.0\ \text{m s}^{-1}$ collides with a stationary $500\ \text{kg}$ dodgem car and bounces back at $0.50\ \text{m s}^{-1}$. Calculate the velocity of the $500\ \text{kg}$ dodgem car after the collision.
    grade: merit
    working:
      - math: m_1v_{1i} + m_2v_{2i} = m_1v_{1f} + m_2v_{2f}
      - math: 400(2.0) + 500(0) = 400(-0.50) + 500v_2
      - math: 800 = -200 + 500v_2
      - math: v_2 = 2.0\ \text{m s}^{-1}
  - ask: A $90\ \text{kg}$ player moving to the right at $v$ collides with a $60\ \text{kg}$ player moving to the left at $3.0\ \text{m s}^{-1}$. The two players collide, stick together, and move to the right at $1.2\ \text{m s}^{-1}$ after the collision. Calculate $v$.
    grade: merit
    from: "2023"
    working:
      - math: m_1v_{1i} + m_2v_{2i} = (m_1+m_2)v_f
      - math: 90v + 60(-3.0) = (90+60)(1.2)
        note: Left is negative, because right is positive.
      - math: 90v - 180 = 180
      - math: v = 4.0\ \text{m s}^{-1}
  - ask: A $1200\ \text{kg}$ car travelling north at $8.0\ \text{m s}^{-1}$ collides with a $1500\ \text{kg}$ car travelling south at $6.0\ \text{m s}^{-1}$. The cars do not stick together. After the collision the $1200\ \text{kg}$ car is moving south at $1.0\ \text{m s}^{-1}$. Calculate the velocity of the $1500\ \text{kg}$ car immediately after the collision, stating its direction.
    grade: merit
    working:
      - math: m_1v_{1i} + m_2v_{2i} = m_1v_{1f} + m_2v_{2f}
      - math: 1200(8.0) + 1500(-6.0) = 1200(-1.0) + 1500v_2
        note: North is positive, so the southward initial velocity and the reversed final velocity of the $1200\ \text{kg}$ car are both negative.
      - math: 600 = -1200 + 1500v_2
      - math: v_2 = 1.2\ \text{m s}^{-1}\ \text{north}
        note: The lighter, faster car reversed the heavier car's direction as well as its own.
  - ask: Two $90\ \text{kg}$ rugby players run directly at each other, one at $5.0\ \text{m s}^{-1}$ and the other standing still. They collide, stick together, and the collision lasts $0.20\ \text{s}$. Calculate the average force the moving player experiences during the collision.
    grade: excellence
    working:
      - math: m_1v_{1i} + m_2v_{2i} = (m_1+m_2)v_f
      - math: 90(5.0) + 90(0) = (90+90)v_f
        note: Find the shared final velocity first. The force on either player needs it.
      - math: v_f = 2.5\ \text{m s}^{-1}
      - math: \Delta p = mv_f - mv_i = 90(2.5) - 90(5.0) = -225\ \text{kg m s}^{-1}
        note: The change in momentum of the moving player alone, not the pair. The pair's total change is zero.
      - math: F = \dfrac{\Delta p}{\Delta t} = \dfrac{-225}{0.20} = -1.1 \times 10^3\ \text{N}
        note: Negative, so the force acts backward on the player and slows him from $5.0\ \text{m s}^{-1}$ to $2.5\ \text{m s}^{-1}$.
  - ask: Two $75\ \text{kg}$ hockey players run directly at each other, one at $4.0\ \text{m s}^{-1}$ and the other at $2.0\ \text{m s}^{-1}$, and collide and hold onto each other. The collision lasts $0.15\ \text{s}$. Calculate the average force the faster player experiences during the collision.
    grade: excellence
    working:
      - math: m_1v_{1i} + m_2v_{2i} = (m_1+m_2)v_f
      - math: 75(4.0) + 75(-2.0) = (75+75)v_f
        note: Find the shared final velocity first. The force on either player needs it. The slower player moves in the opposite direction, so his velocity is negative.
      - math: v_f = 1.0\ \text{m s}^{-1}
      - math: \Delta p = mv_f - mv_i = 75(1.0) - 75(4.0) = -225\ \text{kg m s}^{-1}
        note: The change in momentum of the faster player alone, not the pair. The pair's total change is zero.
      - math: F = \dfrac{\Delta p}{\Delta t} = \dfrac{-225}{0.15} = -1500\ \text{N}
        note: Negative, so the force acts backward on the faster player and slows him from $4.0\ \text{m s}^{-1}$ to $1.0\ \text{m s}^{-1}$.
```

---

## Summary

The total momentum of a pair of objects is conserved when no outside force acts on the pair. One equation covers every case, with one direction taken as positive for both objects: $m_1v_{1i} + m_2v_{2i} = m_1v_{1f} + m_2v_{2f}$. In a coupling collision, the two objects share one final velocity, in the direction of the larger initial momentum. In a rebounding collision, each object has its own final velocity. In an explosion or recoil, the pair starts with one velocity, often zero, and ends with two.

A collision generally leaves the pair with less kinetic energy than it started with. The next lesson, C3, calculates that loss, and tests whether a collision conserves kinetic energy as well as momentum.
