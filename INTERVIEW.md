# Explain one false pass

AI generated this implementation and validation. The owner specified the mission. Use the explanations as study material and distinguish any later personal experiments.

## 30 seconds

A machine support can vary in stiffness. Checking its extreme stiffnesses suggested 29 acceptable vibration absorbers. Searching between the extremes left only three. The application shows the speed and support value that cause an excessive displacement and compares the result with a second numerical solver.

## Two minutes

Begin with the short explanation. Draw a primary mass supported from the floor and a smaller mass attached to it. Apply a sinusoidal force to the primary mass. Write both equations in complex amplitude form. Eliminate the small mass to obtain the impedance. The support multiplier occurs only in the real component. The two displacement limits share one denominator. To maximize motion, minimize that denominator by projecting the zero of its real part onto the allowed support interval.

Show the endpoint winner at 540 RPM. Its critical stiffness is about 91% of nominal. Primary amplitude reaches 2.04446 mm against an illustrative 2 mm limit. Switching to the continuous winner reduces the worst normalized utilization to 89.93%. This is a numerical result for a bounded catalogue. An actual installation requires measured properties and transient checks.

## Five minutes

Extend the previous explanation with three demonstrations of about one minute each.

1. **Derivation.** Write relative displacement divided by primary amplitude as u divided by the complex quantity a−u+i b√u. At tuning, its magnitude becomes 1/(2ζ). Explain why a small primary response can coexist with excessive stroke. Normalize both amplitudes by their individual limits.
2. **Algorithm.** Mark the frequencies where the unconstrained stiffness touches either boundary. Within each piece both squared utilizations are rational polynomials. Find stationary points and threshold crossings with derivative recursion. Contrast derivative roots with a graphing mesh. Show the narrow exceedance ending near 541.58 RPM.
3. **Verification.** Explain independent dimensional complex solves, bounded optimization and Brent refinement. Compare the 7.85 ms audit with a 3.08 ms peak-only sweep. End by discussing a speed ramp, contact with stops and sensitivity to damping. Do not imply a measured hardware improvement.

## Fifteen technical questions

1. **Why complex amplitudes?** They retain phase and turn constant-coefficient differential equations into algebraic ones.
2. **Why two coordinates?** The absorber moves relative to the structure and stores its own kinetic energy.
3. **What is the static check?** Primary displacement is F/(pK), with zero relative travel.
4. **Why a 600 RPM reference?** One excitation per revolution gives 10 cycles per second.
5. **How is the governing metric chosen?** Divide each amplitude by its own limit and take the larger ratio.
6. **Where does worst stiffness lie?** At the feasible support nearest the zero of the real impedance.
7. **Why does that maximize both outputs?** Their numerators are independent of support stiffness at fixed speed.
8. **What if stiffness is known?** The interval collapses and both rules agree.
9. **Why square the magnitude?** Squaring preserves ordering for positive values and removes square roots.
10. **How are switches found?** Solve Q minus a boundary multiplier times H equal to zero, or use the midpoint multiplier for endpoint comparison.
11. **Why test boundaries?** The maximum can occur at a branch endpoint or the edge of the speed window.
12. **How are repeated roots handled?** Evaluate critical points explicitly since a tangent may preserve sign.
13. **What is the complexity?** Fixed degrees and tolerances give linear work and output memory in the number of cartridges.
14. **Why a separate oracle?** Direct matrix solves can reveal an algebraic mistake shared by the curve and ranking code.
15. **What if no design qualifies?** The minimum peak remains useful for comparison, but its value above one flags failure.

## Ten difficult follow-ups

1. If primary damping ratio stays constant instead of its coefficient, how does projection change?
2. Derive the polynomial for rotating imbalance.
3. Can a single support realize every point on the envelope?
4. How would a repeated crossing affect a sign scan?
5. Can you enclose roundoff error near a grazing limit?
6. How would support flexibility in two directions affect the model?
7. What if attachment stiffness also varies continuously?
8. How can you bound transient overshoot during startup?
9. How should force phase be treated for two simultaneous harmonics?
10. How would you validate a stop contact model with hysteresis?

## Five coding exercises

Implement fixed-support replay. Write a tridiagonal extension for three masses. Test the undamped static limit separately. Add a root bracket logger. Compare 1, 0.1 and 0.01 RPM grids on a narrow excursion.

## Five viva prompts

Define damping ratio. State the units of impedance here. Explain the sign of inertial force. Distinguish relative displacement from absolute displacement. Explain why 100% marks a boundary.

## Three evidence-based résumé options

- AI-assisted vibration study screened 36 simulated cartridges and identified 26 endpoint false passes in the documented case.
- AI-generated solver agreed with a dimensional reference across 72 peak checks and 86 interval boundaries.
- AI-assisted interactive catalogue measured 7.85 ms median audit time over 21 trials on the recorded host.
