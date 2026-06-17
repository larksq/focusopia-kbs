---
doc_type: short
full_text: sources/0352 - Driving on Registers.md
---

# 0352. Driving on Registers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Driving on Registers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kirby_Driving_on_Registers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kirby_Driving_on_Registers_CVPR_2026_paper.pdf

## Abstract-backed summary

We present DrivoR, a simple transformer-based architecture for end-to-end autonomous driving. Our
approach builds on pretrained Vision Transformers (ViTs) and introduces camera-aware register tokens
that compress multi-camera features into a compact scene representation, significantly reducing
downstream computation without sacrificing accuracy. These tokens drive two lightweight transformer
decoders that generate and then score candidate trajectories. The scoring decoder learns to mimic an
oracle and predicts interpretable sub-scores e.g., safety or efficiency, enabling
behavior-conditioned driving at inference. Despite its minimal design, DrivoR outperforms or matches
strong baselines across NAVSIM-v1/v2, and closed-loop HUGSIM benchmarks. Our results show that a
pure-transformer architecture, combined with targeted token compression, is sufficient for accurate,
efficient, and adaptive end-to-end driving. Code and checkpoints are available via the project page.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/0352 - Driving on Registers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kirby, Ellington, Boulch, Alexandre, Xu, Yihong, Yin, Yuan, Puy, Gilles, Zablocki, Éloi, Bursuc, Andrei, Gidaris, Spyros, Marlet, Renaud, Bartoccioni, Florent, Cao, Anh-Quan, Samet, Nermin, VU, Tuan-Hung, Cord, Matthieu

