# A support stiffness that endpoint screening misses

**Numerical engineering report · Day 005 · 23 December 2026**

## Abstract

A continuous support audit found 26 false passes among 36 simulated tuned mass dampers screened at two stiffness extremes. Resolving the support factor analytically and solving for speed intervals changed the preferred tuning from 9.8 to 9.4 Hz under the specified motion limits.

## Decision and method

A machine design team might check the softest and stiffest mounts before choosing an absorber. Resonance can occur inside that range. Existing [robust tuning and vibration studies](../NOVELTY.md) motivate testing an explicit witness for this failure. We consider 540–660 RPM under constant harmonic force and seek

$$
\min_{j\in\{0,\dots,35\}}\max_{\omega,p}
\max\left(\frac{|X_j|}{P},\frac{|Y_j-X_j|}{S}\right)
$$

using consistent displacement units. The primary constraint measures absolute motion and the stroke constraint measures relative motion. [Theory](../THEORY.md) derives the shared worst stiffness, then isolates stationary points and boundary crossings. The control restricts stiffness to two endpoints but retains the same speed solver. This isolates the effect of the uncertainty assumption.

## Experiment

Use a 100 kg single support mode at 10 Hz nominal and attach 5 kg through one of six spring settings from 8.6 to 10.6 Hz in 0.4 Hz increments. Combine each with damping ratios from 6% through 26% in four percentage point increments. The synthetic study uses 100 N, ±25% support variation, 2 mm primary and 6 mm relative amplitude limits. No measurements or product specifications enter the study.

## Evidence

At 540 RPM the endpoint-selected cartridge reaches 2.04446 mm primary displacement when support stiffness is 0.90951 times nominal. It exceeds the primary limit until about 541.58 RPM. The continuous selection reaches 89.93% utilization, governed by stroke. Only three designs satisfy both limits throughout. With ±10% support variation both methods select the same cartridge. The result depends on support range.

The independent complex solver agreed within 1e−7 dimensionless usage and 1e−5 RPM on all reported boundaries. The largest observed errors were much smaller. See [validation](../VALIDATION.md). The JavaScript audit took 7.85 ms median versus 3.08 ms for peak sampling without boundary isolation. [Measurements](../BENCHMARKS.md) include memory and host details.

## Limitations and follow-up

This is a linear steady-state example. The applied force does not scale with rotation speed as a rotating imbalance would. No friction, contact after reaching the stop, higher modes, uncertain damping, fatigue or startup dynamics are represented. The limits are illustrative. A useful next experiment would compare a speed ramp with a transient two-mass solution and explicitly record first stop contact. No physical qualification is claimed.

## References

- [H. P. Gavin, Tuned Mass Dampers, Duke University](https://people.duke.edu/~hpgavin/StructuralDynamics/TunedMassDamper.pdf)
- [Generalized framework for robust design of tuned mass damper systems](https://www.sciencedirect.com/science/article/pii/S0022460X10005924)
- [SciPy brentq](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.brentq.html)
