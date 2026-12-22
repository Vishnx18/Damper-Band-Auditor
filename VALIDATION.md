# Validation · 23 December 2026

Synthetic example, 540–660 RPM, 100 N, support stiffness ±25%, primary motion 2 mm and relative stroke 6 mm. Values are peak amplitudes.

|Planner|ID|Tuning|Damping|Endpoint peak|Continuous peak|Exceedance within the band|
|---|---|---|---|---|---|---|
|Endpoint|20|9.8 Hz|14%|64.36%|102.22%|540 to 541.58076 RPM|
|Continuous|14|9.4 Hz|14%|70.95%|89.93%|None|

At 540 RPM the endpoint winner reaches 2.044460 mm at 90.9511% nominal support stiffness. Its stroke there is 5.727116 mm. The continuous winner reaches its worst stroke of 5.395797 mm at 88.9741% nominal stiffness. Primary displacement at that point is 1.652383 mm. With zero spread both methods select #14 and peak usage is 78.09%. At ±20% the endpoint choice changes to #25, which reaches 131.39% on continuous replay. See the full [sensitivity series](benchmarks/results.json).

## Independent calculation

[The Python oracle](tests/reference.py) uses dimensional two-by-two complex NumPy solves on a 0.05 RPM mesh. For the continuous check it interpolates reciprocal squared utilization in stiffness from three solves and evaluates the quadratic vertex and endpoints. The common denominator makes the interpolation valid for either output at fixed speed. SciPy bounded minimization recomputes the interior worst stiffness during local peak refinement. Brent refinement solves each detected crossing. This independent mesh could miss very narrow excursions.

[Recorded comparison](benchmarks/reference.json) covers 72 mode and cartridge combinations. Maximum absolute utilization error was 9.33e−15 and maximum boundary difference was 3.07e−12 RPM across 86 boundaries including clipped endpoints. Required tolerances are 1e−7 and 1e−5 RPM. Both winners matched.

The 18 Node tests cover static compliance, resonant motion ratio, double roots, invalid inputs, deterministic CLI and bundled controls. Five support ranges × 36 cartridges × 601 speeds verify sampled membership and peak bounds. An initial regression exposed signed zero at an exactly representable root. The bisection now returns exact hits immediately and the linear branch canonicalizes zero. The unchanged test and clean rerun passed. No external runtime packages. Common credential patterns and local path strings were checked before release.
