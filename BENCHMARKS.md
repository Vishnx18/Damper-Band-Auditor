# Benchmarks

[Code](benchmarks/run.js) · [Recorded sample](benchmarks/results.json). Node 24.24.0 on Linux, Xeon Platinum 8573C. Each method ran in a separate process with four warmups and 21 timed trials using performance.now. Maximum resident set includes V8 and warmups. No processor affinity. Times exclude startup, JSON, rendering and the Python oracle.

|Task|Median ms|Range ms|Peak RSS KiB|
|---|---:|---:|---:|
|All 36, both models and bands|7.851|5.943–22.271|56,724|
|Continuous stiffness, 1,201 speeds, peaks only|3.079|2.342–7.385|47,480|

The sampled sweep was faster. Both methods selected #14 and recorded zero peak gap for this case. The sweep shares the stiffness projection, omits endpoint comparison and does not solve for threshold boundaries. There is no speedup claim. The independent oracle checks the projection itself. Sensitivity columns in the JSON are spread, continuous ID, endpoint ID, continuous optimum usage and continuous replay of the endpoint selection.
