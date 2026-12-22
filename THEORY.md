# From a forced oscillator to RPM intervals

## Boundary and forcing model

A rigid floor supports a translating mass $M=100$ kg. A secondary mass $m=5$ kg connects only to the primary mass. Both springs and viscous dashpots are linear. Coordinates $x,y$ measure absolute displacements from static equilibrium. Apply $F\cos\omega t$ to the primary mass, one cycle per revolution. The force amplitude is independent of speed. Ignore startup and seek the periodic solution after initial transients decay.

With $\omega_0=20\pi$ rad/s, define $K=M\omega_0^2$, support stiffness $pK$, $p\in[1-s,1+s]$, support damping $C=0.03 M\omega_0$, attachment stiffness $k=m(t\omega_0)^2$ and damping $d=2\zeta m t\omega_0$. The tuning ratio $t$ references the nominal mode. Support damping stays fixed as stiffness changes. Equilibrium requires

$$
M\ddot x+C\dot x+pKx+d(\dot x-\dot y)+k(x-y)=F\cos\omega t,
\qquad m\ddot y+d(\dot y-\dot x)+k(y-x)=0.
$$

Each term is a force in N. Both stiffness and damping quadratic forms are positive definite for the permitted inputs. With zero forcing the rate of change of mechanical energy is $-C\dot x^2-d(\dot y-\dot x)^2$, so free transients decay.

## Elimination

Write $x=\Re(Xe^{i\omega t})$ and similarly for $y$. Set $u=(\mathrm{RPM}/600)^2$, $\mu=m/M$, $c=0.03$, $a=t^2$, $b=2\zeta t$. The second equation gives

$$
Y-X=\frac{uX}{a-u+i b\sqrt{u}}.
$$

Insert into the first equation. The dimensionless impedance is

$$
Z=\frac{F}{KX}=p-u+i c\sqrt{u}-\mu u\frac{a+i b\sqrt{u}}{a-u+i b\sqrt{u}} .
$$

Multiplying by the conjugate gives $H=(a-u)^2+b^2u$, $Q=u[H+\mu a(a-u)+\mu b^2u]$ and

$$
|Z|^2=(p-Q/H)^2+u(c+\mu b u^2/H)^2.
$$

Thus the peak primary amplitude in mm is $1000F/(K|Z|)$ and the stroke is that value multiplied by $u/\sqrt H$. Both share the same maximizing stiffness. The minimum squared distance from $Q/H$ to the support interval is attained by clipping that number to the interval. If restricted to endpoints, choose the nearer endpoint. The worst stiffness is local to each speed. An envelope is not one machine trajectory.

## Continuous speed calculation

Let $P,S$ denote motion limits in mm. Utilization is the maximum of the two amplitude-to-limit ratios. Set $A=1000F/K$ in mm. The squared ratios are $N_x/D$ and $N_s/D$, with

$$
N_x=(A/P)^2H^2,\qquad N_s=(A/S)^2u^2H,\qquad
D=(pH-Q)^2+u(cH+\mu b u^2)^2.
$$

In the interior branch the first term of D vanishes. Partition the domain at the real roots of $Q-(1\pm s)H$ for the continuous model or $Q-H$ for endpoint switching. On each piece D is a positive polynomial. For each numerator evaluate branch ends and all roots of $N'D-ND'$. Maximizing each output separately suffices since maximum commutes with maximum. Subdivide again at $N-D=0$ and test interval midpoints. The displayed bands are closures of the exceedance intervals clipped to the speed window. Equality alone is not an exceedance. Adjacent intervals touching at a single equality can be displayed together.

## Numerics and cost

The solver uses $z=u-1$ in [−0.19, 0.21] and ascending shifted coefficients to reduce cancellation. Recursively isolate derivative roots, which split the domain into monotone pieces. Test critical points separately for even roots and bisect each sign change. After n bisections a bracket shrinks by $2^{-n}$. Stop after 52 steps or width below 1e−14. This is a direct steady-state calculation without time stepping.

Polynomial degrees are bounded by 9 for the stationary equation. Coefficients are normalized, trailing coefficients below 1e−15 trimmed, critical residuals below 1e−13 treated as possible roots and locations within 1e−10 merged. Nearly coincident roots and grazing contacts are ill-conditioned. The procedure does not provide interval-arithmetic certification. With fixed degrees and tolerances, work and output storage scale linearly with catalogue size. Horner evaluation costs O(d) for degree d. A conservative bound per isolation is O(d³ B) for B bisections and O(d²) recursion workspace. Rendering samples curves separately from the interval solver.
