---
doc_type: short
full_text: sources/0470 - Unified Humanoid Fall-Safety Policy from a Few Demonstrations.md
---

# 0470. Unified Humanoid Fall-Safety Policy from a Few Demonstrations

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Unified Humanoid Fall-Safety Policy from a Few Demonstrations
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.07407v1
- PDF: https://arxiv.org/pdf/2511.07407v1

## Abstract-backed summary

Falling is an inherent risk of humanoid mobility. Maintaining stability is thus a primary safety
focus in robot control and learning, yet no existing approach fully averts loss of balance. When
instability does occur, prior work addresses only isolated aspects of falling: avoiding falls,
choreographing a controlled descent, or standing up afterward. Consequently, humanoid robots lack
integrated strategies for impact mitigation and prompt recovery when real falls defy these scripts.
We aim to go beyond keeping balance to make the entire fall-and-recovery process safe and
autonomous: prevent falls when possible, reduce impact when unavoidable, and stand up when fallen.
By fusing sparse human demonstrations with reinforcement learning and an adaptive diffusion-based
memory of safe reactions, we learn adaptive whole-body behaviors that unify fall prevention, impact
mitigation, and rapid recovery in one policy. Experiments in simulation and on a Unitree G1
demonstrate robust sim-to-real transfer, lower impact forces, and consistently fast recovery across
diverse disturbances, pointing towards safer, more resilient humanoids in real environments. Videos
are available at https://firm2025.github.io/.

## Key concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]

## Source note

- [[sources/0470 - Unified Humanoid Fall-Safety Policy from a Few Demonstrations]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhengjie Xu, Ye Li, Kwan-yee Lin, Stella X. Yu

