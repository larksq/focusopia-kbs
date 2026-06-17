---
doc_type: source
venue: CVPR 2026
paper_index: 352
---

# 0352. Driving on Registers

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kirby_Driving_on_Registers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kirby_Driving_on_Registers_CVPR_2026_paper.pdf
- Authors: Kirby, Ellington, Boulch, Alexandre, Xu, Yihong, Yin, Yuan, Puy, Gilles, Zablocki, Éloi, Bursuc, Andrei, Gidaris, Spyros, Marlet, Renaud, Bartoccioni, Florent, Cao, Anh-Quan, Samet, Nermin, VU, Tuan-Hung, Cord, Matthieu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0352 - Driving on Registers]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Abstract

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

