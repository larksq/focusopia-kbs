---
doc_type: short
full_text: sources/0300 - DAGDiff - Guiding Dual-Arm Grasp Diffusion to Stable and Collision-Free Grasps.md
---

# 0300. DAGDiff: Guiding Dual-Arm Grasp Diffusion to Stable and Collision-Free Grasps

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DAGDiff: Guiding Dual-Arm Grasp Diffusion to Stable and Collision-Free Grasps
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.21145v2
- PDF: https://arxiv.org/pdf/2509.21145v2

## Abstract-backed summary

Reliable dual-arm grasping is essential for manipulating large and complex objects but remains a
challenging problem due to stability, collision, and generalization requirements. Prior methods
typically decompose the task into two independent grasp proposals, relying on region priors or
heuristics that limit generalization and provide no principled guarantee of stability. We propose
DAGDiff, an end-to-end framework that directly denoises to grasp pairs in the SE(3) x SE(3) space.
Our key insight is that stability and collision can be enforced more effectively by guiding the
diffusion process with classifier signals, rather than relying on explicit region detection or
object priors. To this end, DAGDiff integrates geometry-, stability-, and collision-aware guidance
terms that steer the generative process toward grasps that are physically valid and force-closure
compliant. We comprehensively evaluate DAGDiff through analytical force-closure checks, collision
analysis, and large-scale physics-based simulations, showing consistent improvements over previous
work on these metrics. Finally, we demonstrate that our framework generates dual-arm grasps directly
on real-world point clouds of previously unseen objects, which are executed on a heterogeneous
dual-arm setup where two manipulators reliably grasp and lift them.

## Key concepts

- [[concepts/collision-free|Collision Free]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/point-clouds|Point Clouds]]

## Source note

- [[sources/0300 - DAGDiff - Guiding Dual-Arm Grasp Diffusion to Stable and Collision-Free Grasps]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Md Faizal Karim, Vignesh Vembar, Keshab Patra, Gaurav Singh, K Madhava Krishna

