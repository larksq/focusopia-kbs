---
doc_type: short
full_text: sources/0255 - Metric, Inertially Aligned Monocular State Estimation Via Kinetodynamic Priors.md
---

# 0255. Metric, Inertially Aligned Monocular State Estimation Via Kinetodynamic Priors

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Metric, Inertially Aligned Monocular State Estimation Via Kinetodynamic Priors
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.20496v3
- PDF: https://arxiv.org/pdf/2511.20496v3

## Abstract-backed summary

Accurate state estimation for flexible robotic systems poses significant challenges, particularly
for platforms with dynamically deforming structures that invalidate rigid-body assumptions. This
paper addresses this problem and enables the extension of existing rigid-body pose estimation
methods to non-rigid systems. Our approach integrates two core components: first, we capture elastic
properties using a deformation-force model, efficiently learned via a Multi-Layer Perceptron;
second, we resolve the platform's inherently smooth motion using continuous-time B-spline kinematic
models. By continuously applying Newton's Second Law, our method formulates the relationship between
visually-derived trajectory acceleration and predicted deformation-induced acceleration. We
demonstrate that our approach not only enables robust and accurate pose estimation on non-rigid
platforms, but also shows that the properly modeled platform physics allow for the recovery of
inertial sensing properties. We validate this feasibility on a simple spring-camera system, showing
how it robustly resolves the typically ill-posed problem of metric scale and gravity recovery in
monocular visual odometry.

## Key concepts

- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/poses-significant|Poses Significant]]
- [[concepts/robotic-systems|Robotic Systems]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0255 - Metric, Inertially Aligned Monocular State Estimation Via Kinetodynamic Priors]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiaxin Liu, Min Li, Wanting Xu, Liang Li, Jiaqi Yang, Laurent Kneip

