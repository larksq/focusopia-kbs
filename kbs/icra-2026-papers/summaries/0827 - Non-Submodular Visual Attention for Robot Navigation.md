---
doc_type: short
full_text: sources/0827 - Non-Submodular Visual Attention for Robot Navigation.md
---

# 0827. Non-Submodular Visual Attention for Robot Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Non-Submodular Visual Attention for Robot Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.00942v1
- PDF: https://arxiv.org/pdf/2510.00942v1

## Abstract-backed summary

This paper presents a task-oriented computational framework to enhance Visual-Inertial Navigation
(VIN) in robots, addressing challenges such as limited time and energy resources. The framework
strategically selects visual features using a Mean Squared Error (MSE)-based, non-submodular
objective function and a simplified dynamic anticipation model. To address the NP-hardness of this
problem, we introduce four polynomial-time approximation algorithms: a classic greedy method with
constant-factor guarantees; a low-rank greedy variant that significantly reduces computational
complexity; a randomized greedy sampler that balances efficiency and solution quality; and a
linearization-based selector based on a first-order Taylor expansion for near-constant-time
execution. We establish rigorous performance bounds by leveraging submodularity ratios, curvature,
and element-wise curvature analyses. Extensive experiments on both standardized benchmarks and a
custom control-aware platform validate our theoretical results, demonstrating that these methods
achieve strong approximation guarantees while enabling real-time deployment.

## Key concepts

- [[concepts/aerial-robot|Aerial Robot]]
- [[concepts/challenges-such|Challenges Such]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/robot-navigation|Robot Navigation]]

## Source note

- [[sources/0827 - Non-Submodular Visual Attention for Robot Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Reza Vafaee, Kian Behzad, Milad Siami, Luca Carlone, Ali Jadbabaie

