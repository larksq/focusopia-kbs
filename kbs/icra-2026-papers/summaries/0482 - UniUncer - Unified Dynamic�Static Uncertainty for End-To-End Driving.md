---
doc_type: short
full_text: sources/0482 - UniUncer - Unified Dynamic�Static Uncertainty for End-To-End Driving.md
---

# 0482. UniUncer: Unified Dynamic�Static Uncertainty for End-To-End Driving

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** UniUncer: Unified Dynamic�Static Uncertainty for End-To-End Driving
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.07686v2
- PDF: https://arxiv.org/pdf/2603.07686v2

## Abstract-backed summary

End-to-end (E2E) driving has become a cornerstone of both industry deployment and academic research,
offering a single learnable pipeline that maps multi-sensor inputs to actions while avoiding
hand-engineered modules. However, the reliability of such pipelines strongly depends on how well
they handle uncertainty: sensors are noisy, semantics can be ambiguous, and interaction with other
road users is inherently stochastic. Uncertainty also appears in multiple forms: classification vs.
localization, and, crucially, in both static map elements and dynamic agents. Existing E2E
approaches model only static-map uncertainty, leaving planning vulnerable to overconfident and
unreliable inputs. We present UniUncer, the first lightweight, unified uncertainty framework that
jointly estimates and uses uncertainty for both static and dynamic scene elements inside an E2E
planner. Concretely: (1) we convert deterministic heads to probabilistic Laplace regressors that
output per-vertex location and scale for vectorized static and dynamic entities; (2) we introduce an
uncertainty-fusion module that encodes these parameters and injects them into object/map queries to
form uncertainty-aware queries; and (3) we design an uncertainty-aware gate that adaptively
modulates reliance on historical inputs (ego status or temporal perception queries) based on current
uncertainty levels. The design adds minimal overhead and drops throughput by only $\sim$0.5 FPS
while remaining plug-and-play for common E2E backbones. On nuScenes (open-loop), UniUncer reduces
average L2 trajectory error by 7\%. On NavsimV2 (pseudo closed-loop), it improves overall EPDMS by
10.8\% and notable stage two gains in challenging, interaction-heavy scenes. Ablations confirm that
dynamic-agent uncertainty and the uncertainty-aware gate are both necessary.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/closed-loop|Closed Loop]]
- [[concepts/end-end|End End]]

## Source note

- [[sources/0482 - UniUncer - Unified Dynamic�Static Uncertainty for End-To-End Driving]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yu Gao, Jijun Wang, Zongzheng Zhang, Anqing Jiang, Yiru Wang, Yuwen Heng, Shuo Wang, Hao Sun, Zhangfeng Hu, Hao Zhao

