---
doc_type: short
full_text: sources/1225 - GaussTwin - Unified Simulation and Correction with Gaussian Splatting for Robotic Digital Twins.md
---

# 1225. GaussTwin: Unified Simulation and Correction with Gaussian Splatting for Robotic Digital Twins

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GaussTwin: Unified Simulation and Correction with Gaussian Splatting for Robotic Digital Twins
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.05108v1
- PDF: https://arxiv.org/pdf/2603.05108v1

## Abstract-backed summary

Digital twins promise to enhance robotic manipulation by maintaining a consistent link between
real-world perception and simulation. However, most existing systems struggle with the lack of a
unified model, complex dynamic interactions, and the real-to-sim gap, which limits downstream
applications such as model predictive control. Thus, we propose GaussTwin, a real-time digital twin
that combines position-based dynamics with discrete Cosserat rod formulations for physically
grounded simulation, and Gaussian splatting for efficient rendering and visual correction. By
anchoring Gaussians to physical primitives and enforcing coherent SE(3) updates driven by
photometric error and segmentation masks, GaussTwin achieves stable prediction-correction while
preserving physical fidelity. Through experiments in both simulation and on a Franka Research 3
platform, we show that GaussTwin consistently improves tracking accuracy and robustness compared to
shape-matching and rigid-only baselines, while also enabling downstream tasks such as push-based
planning. These results highlight GaussTwin as a step toward unified, physically meaningful digital
twins that can support closed-loop robotic interaction and learning.

## Key concepts

- [[concepts/control-robotic|Control Robotic]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/1225 - GaussTwin - Unified Simulation and Correction with Gaussian Splatting for Robotic Digital Twins]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yichen Cai, Paul Jansonnie, Cristiana de Farias, Oleg Arenz, Jan Peters

