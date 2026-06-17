---
doc_type: short
full_text: sources/3011 - GEM - Generating LiDAR World Model via Deformable Mamba.md
---

# 3011. GEM: Generating LiDAR World Model via Deformable Mamba

**Source type:** CVPR 2026 accepted paper
**Paper title:** GEM: Generating LiDAR World Model via Deformable Mamba
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_GEM_Generating_LiDAR_World_Model_via_Deformable_Mamba_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_GEM_Generating_LiDAR_World_Model_via_Deformable_Mamba_CVPR_2026_paper.pdf

## Abstract-backed summary

World models, which simulate environmental dynamics and generate sensor observations, are gaining
increasing attention in autonomous driving. However, progress in LiDAR-based world models has lagged
behind those built on camera videos or occupancy data, primarily due to two core challenges: the
inherent disorder of LiDAR point clouds and the difficulty of distinguishing dynamic objects from
static structures. To address these issues, we propose GEM: a Generative LiDAR world model that
leverages dEformable Mamba architecture, significantly improving fidelity and imaginative
capability. Specifically, leveraging the structural similarity between sequential laser scanning and
Mamba's processing mechanism, we first tokenize LiDAR sweeps into compact representations via a
custom LiDAR scene tokenizer. After unsupervised disentanglement of tokenized features via a
dynamic-static separator, a tri-path deformable Mamba is introduced to perform selective scanning
and adaptive gating fusion over the disentangled features, leading to enhanced spatial-temporal
understanding of the world evolution. Optionally, a planner and a BEV layout controller can be
integrated to explore the model's capability for autonomous rollout and its potential to generate
"what-if" scenarios. Extensive experiments show that GEM achieves state-of-the-art performances
across diverse benchmarks and evaluation settings, demonstrating its superiority and effectiveness.
Project page: https://github.com/wuyang98/GEM .

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/3011 - GEM - Generating LiDAR World Model via Deformable Mamba]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Yang, Liu, Zhaojiang, Meng, Qiang, Liu, Youquan, Weng, Renliang, Qian, Jianjun, Yang, Jian, Xie, Jin

