---
doc_type: short
full_text: sources/2831 - PerpetualWonder - Long-horizon Action-conditioned 4D Scene Generation.md
---

# 2831. PerpetualWonder: Long-horizon Action-conditioned 4D Scene Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** PerpetualWonder: Long-horizon Action-conditioned 4D Scene Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhan_PerpetualWonder_Long-horizon_Action-conditioned_4D_Scene_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhan_PerpetualWonder_Long-horizon_Action-conditioned_4D_Scene_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce PerpetualWonder, a hybrid generative simulator that enables long-horizon,
action-conditioned 4D scene generation from a single image. Current works fail at this task because
their physical state is decoupled from their visual representation, which prevents generative
refinements to update the underlying physics for subsequent interactions. PerpetualWonder solves
this by introducing the first true closed-loop system. It features a novel unified representation
that creates a bidirectional link between the physical state and visual primitives, allowing
generative refinements to correct both the dynamics and appearance. It also introduces a robust
update mechanism that gathers supervision from multiple viewpoints to resolve optimization
ambiguity. Experiments demonstrate that from a single image, PerpetualWonder can successfully
simulate complex, multi-step interactions from long-horizon actions, maintaining physical
plausibility and visual consistency.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/long-video-understanding|Long Video Understanding]]

## Source note

- [[sources/2831 - PerpetualWonder - Long-horizon Action-conditioned 4D Scene Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhan, Jiahao, Li, Zizhang, Yu, Hong-Xing, Wu, Jiajun

