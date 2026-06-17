---
doc_type: short
full_text: sources/1106 - CAPE - Context-Aware Diffusion Policy Via Proximal Mode Expansion for Collision Avoidance.md
---

# 1106. CAPE: Context-Aware Diffusion Policy Via Proximal Mode Expansion for Collision Avoidance

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CAPE: Context-Aware Diffusion Policy Via Proximal Mode Expansion for Collision Avoidance
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.22773v1
- PDF: https://arxiv.org/pdf/2511.22773v1

## Abstract-backed summary

In robotics, diffusion models can capture multi-modal trajectories from demonstrations, making them
a transformative approach in imitation learning. However, achieving optimal performance following
this regiment requires a large-scale dataset, which is costly to obtain, especially for challenging
tasks, such as collision avoidance. In those tasks, generalization at test time demands coverage of
many obstacles types and their spatial configurations, which are impractical to acquire purely via
data. To remedy this problem, we propose Context-Aware diffusion policy via Proximal mode Expansion
(CAPE), a framework that expands trajectory distribution modes with context-aware prior and guidance
at inference via a novel prior-seeded iterative guided refinement procedure. The framework generates
an initial trajectory plan and executes a short prefix trajectory, and then the remaining trajectory
segment is perturbed to an intermediate noise level, forming a trajectory prior. Such a prior is
context-aware and preserves task intent. Repeating the process with context-aware guided denoising
iteratively expands mode support to allow finding smoother, less collision-prone trajectories. For
collision avoidance, CAPE expands trajectory distribution modes with collision-aware context,
enabling the sampling of collision-free trajectories in previously unseen environments while
maintaining goal consistency. We evaluate CAPE on diverse manipulation tasks in cluttered unseen
simulated and real-world settings and show up to 26% and 80% higher success rates respectively
compared to SOTA methods, demonstrating better generalization to unseen environments.

## Key concepts

- [[concepts/aware-policy|Aware Policy]]
- [[concepts/collision-free|Collision Free]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/policy-that|Policy That]]

## Source note

- [[sources/1106 - CAPE - Context-Aware Diffusion Policy Via Proximal Mode Expansion for Collision Avoidance]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Rui Heng Yang, Xuan Zhao, Leo Maxime Brunswic, Montgomery Alban, Mateo Clemente, Tongtong Cao, Jun Jin, Amir Rasouli

