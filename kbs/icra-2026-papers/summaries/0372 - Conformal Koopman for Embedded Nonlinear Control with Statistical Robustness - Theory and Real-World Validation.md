---
doc_type: short
full_text: sources/0372 - Conformal Koopman for Embedded Nonlinear Control with Statistical Robustness - Theory and Real-World Validation.md
---

# 0372. Conformal Koopman for Embedded Nonlinear Control with Statistical Robustness: Theory and Real-World Validation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Conformal Koopman for Embedded Nonlinear Control with Statistical Robustness: Theory and Real-World Validation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.21580v1
- PDF: https://arxiv.org/pdf/2603.21580v1

## Abstract-backed summary

We propose a fully data-driven, Koopman-based framework for statistically robust control of
discrete-time nonlinear systems with linear embeddings. Establishing a connection between the
Koopman operator and contraction theory, it offers distribution-free probabilistic bounds on the
state tracking error under Koopman modeling uncertainty. Conformal prediction is employed here to
rigorously derive a bound on the state-dependent modeling uncertainty throughout the trajectory,
ensuring safety and robustness without assuming a specific error prediction structure or
distribution. Unlike prior approaches that merely combine conformal prediction with Koopman-based
control in an open-loop setting, our method establishes a closed-loop control architecture with
formal guarantees that explicitly account for both forward and inverse modeling errors. Also, by
expressing the tracking error bound in terms of the control parameters and the modeling errors, our
framework offers a quantitative means to formally enhance the performance of arbitrary Koopman-based
control. We validate our method both in numerical simulations with the Dubins car and in real-world
experiments with a highly nonlinear flapping-wing drone. The results demonstrate that our method
indeed provides formal safety guarantees while maintaining accurate tracking performance under
Koopman modeling uncertainty.

## Key concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/closed-loop|Closed Loop]]
- [[concepts/open-world|Open World]]
- [[concepts/time-control|Time Control]]

## Source note

- [[sources/0372 - Conformal Koopman for Embedded Nonlinear Control with Statistical Robustness - Theory and Real-World Validation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Koki Hirano, Hiroyasu Tsukamoto

