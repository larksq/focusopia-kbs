---
doc_type: short
full_text: sources/0092 - From Demonstrations to Safe Deployment - Path-Consistent Safety Filtering for Diffusion Policies.md
---

# 0092. From Demonstrations to Safe Deployment: Path-Consistent Safety Filtering for Diffusion Policies

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** From Demonstrations to Safe Deployment: Path-Consistent Safety Filtering for Diffusion Policies
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.06385v2
- PDF: https://arxiv.org/pdf/2511.06385v2

## Abstract-backed summary

Diffusion policies (DPs) achieve state-of-the-art performance on complex manipulation tasks by
learning from large-scale demonstration datasets, often spanning multiple embodiments and
environments. However, they cannot guarantee safe behavior, requiring external safety mechanisms.
These, however, alter actions in ways unseen during training, causing unpredictable behavior and
performance degradation. To address these problems, we propose path-consistent safety filtering
(PACS) for DPs. Our approach performs path-consistent braking on a trajectory computed from the
sequence of generated actions. In this way, we keep the execution consistent with the training
distribution of the policy, maintaining the learned, task-completing behavior. To enable real-time
deployment and handle uncertainties, we verify safety using set-based reachability analysis. Our
experimental evaluation in simulation and on three challenging real-world human-robot interaction
tasks shows that PACS (a) provides formal safety guarantees in dynamic environments, (b) preserves
task success rates, and (c) outperforms reactive safety approaches, such as control barrier
functions, by up to 68 % in terms of task success. Videos are available at our project website:
https://tum-lsy.github.io/pacs.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/manipulation-policies|Manipulation Policies]]

## Source note

- [[sources/0092 - From Demonstrations to Safe Deployment - Path-Consistent Safety Filtering for Diffusion Policies]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ralf Römer, Julian Balletshofer, Jakob Thumm, Marco Pavone, Angela P. Schoellig, Matthias Althoff

