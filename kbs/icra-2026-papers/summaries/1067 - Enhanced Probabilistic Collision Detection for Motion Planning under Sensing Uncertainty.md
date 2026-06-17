---
doc_type: short
full_text: sources/1067 - Enhanced Probabilistic Collision Detection for Motion Planning under Sensing Uncertainty.md
---

# 1067. Enhanced Probabilistic Collision Detection for Motion Planning under Sensing Uncertainty

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Enhanced Probabilistic Collision Detection for Motion Planning under Sensing Uncertainty
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2502.15525v3
- PDF: https://arxiv.org/pdf/2502.15525v3

## Abstract-backed summary

Probabilistic collision detection (PCD) is essential in motion planning for robots operating in
unstructured environments, where considering sensing uncertainty helps prevent damage. Existing PCD
methods mainly used simplified geometric models and addressed only position estimation errors. This
paper presents an enhanced PCD method with two key advancements: (a) using superquadrics for more
accurate shape approximation and (b) accounting for both position and orientation estimation errors
to improve robustness under sensing uncertainty. Our method first computes an enlarged surface for
each object that encapsulates its observed rotated copies, thereby addressing the orientation
estimation errors. Then, the collision probability under the position estimation errors is
formulated as a chance-constraint problem that is solved with a tight upper bound. Both the two
steps leverage the recently developed normal parameterization of superquadric surfaces. Results show
that our PCD method is twice as close to the Monte-Carlo sampled baseline as the best existing PCD
method and reduces path length by 30% and planning time by 37%, respectively. A Real2Sim2Real
pipeline further validates the importance of considering orientation estimation errors, showing that
the collision probability of executing the planned path in simulation is only 2%, compared to 9% and
29% when considering only position estimation errors or no errors at all.

## Key concepts

- [[concepts/environments-where|Environments Where]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/planning-that|Planning That]]

## Source note

- [[sources/1067 - Enhanced Probabilistic Collision Detection for Motion Planning under Sensing Uncertainty]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xiaoli Wang, Sipu Ruan, Xin Meng, Gregory Chirikjian

