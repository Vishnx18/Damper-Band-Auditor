# Study the missed resonance

## From a spring to two moving masses

Review Hooke's law, Newton's second law, complex magnitude, derivatives, inequalities and bisection. A 100 kg mass on a spring of stiffness 100(20π)² N/m oscillates at 10 Hz when undamped. A 100 N static load deflects it by about 0.253 mm at nominal stiffness. A secondary mass moves with it at zero frequency, giving zero relative travel. Near resonance the two masses can move out of phase. Subtract complex motions before taking magnitudes.

Write the second mass equation and substitute harmonic motion. Two differentiations multiply by −ω². Collect terms to express relative motion in terms of the primary displacement. Insert that result into the primary equation. See [the full derivation](THEORY.md). Only the real part of impedance contains support stiffness. Plot the squared distance to a fixed point on a number line. The closest point of a closed interval can lie inside it.

## Follow the execution

1. Read examples/study.json. At 540 RPM calculate squared speed ratio 0.81.
2. Trace response in src/audit.js with cartridge 20. Compute H and Q/H, then clip that ratio to [0.75,1.25]. Recover about 0.90951. Multiply force by 1000/K to convert the displacement scale to mm.
3. Compare the two normalized amplitudes. Confirm that 2.04446 / 2 exceeds 5.72712 / 6.
4. In audit, draw vertical lines at the projection switches. Each polynomial uses ascending powers of squared speed ratio minus one. Differentiate the quotient on one piece. The sign of N−D tells you which side of the limit you are on.
5. In roots, derivative zeros split the domain. A sign-only scan misses a repeated root. Inspect the zero regression in tests/audit.test.js.
6. In study, rank each cartridge twice. In src/app.js, compare the selected RPM cursor with the overall maximum. Check that a saved JSON file contains 36 rows.

## Practice

**Common mistakes** include treating RPM as Hz, changing damping with stiffness, confusing peak and peak-to-peak travel, and reading one envelope as a fixed machine. A screening study can guide machine mount, pump or test fixture design before detailed physical validation.

**30 minutes** — Spend five calculating static displacement, seven deriving the relative motion, eight reproducing the #20 witness, five changing stiffness spread to 10%, and five explaining why both methods then agree.

**Personal implementation ideas** — Add a fixed-stiffness curve, implement a CSV export of boundary witnesses, and support force proportional to speed squared with new verification tests. None are credited yet.

**Quiz** — What happens at zero speed? Why can the endpoint result be optimistic? Why can different speeds have different worst mounts? Answer with static equilibrium, the nearest-point construction and the frequency dependence of Q/H.

**Debugging challenge** — In a scratch copy replace continuous projection with endpoint selection. Identify which baseline regression fails and reconstruct the missing stiffness without using the browser. Restore the projection and rerun the tests.

**Reading** — Start with Gavin's oscillator equations and the robust design article linked in [the report](docs/Report.md#references). Compare the SciPy crossing solver with the recursive method here.
