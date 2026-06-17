---
doc_type: short
full_text: sources/1671 - CoLC - Communication-Efficient Collaborative Perception with LiDAR Completion.md
---

# 1671. CoLC: Communication-Efficient Collaborative Perception with LiDAR Completion

**Source type:** CVPR 2026 accepted paper
**Paper title:** CoLC: Communication-Efficient Collaborative Perception with LiDAR Completion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_CoLC_Communication-Efficient_Collaborative_Perception_with_LiDAR_Completion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_CoLC_Communication-Efficient_Collaborative_Perception_with_LiDAR_Completion_CVPR_2026_paper.pdf

## Abstract-backed summary

Collaborative perception empowers autonomous agents to share complementary information and overcome
perception limitations. While early fusion offers more perceptual complementarity and is inherently
robust to model heterogeneity, its high communication cost has limited its practical deployment,
prompting most existing works to favor intermediate or late fusion. To address this, we propose a
communication-efficient early collaborative perception framework that incorporates LiDAR completion
to restore scene completeness under sparse transmission, dubbed as CoLC. Specifically, the CoLC
integrates three complementary designs. First, each neighbor agent applies Foreground-Aware Point
Sampling (FAPS) to selectively transmit informative points that retain essential structural and
contextual cues under bandwidth constraints. The ego agent then employs Completion-Enhanced Early
Fusion (CEEF) to reconstruct dense pillars from the received sparse inputs and adaptively fuse them
with its own observations, thereby restoring spatial completeness. Finally, the Dense-Guided Dual
Alignment (DGDA) strategy enforces semantic and geometric consistency between the enhanced and dense
pillars during training, ensuring consistent and robust feature learning. Experiments on both
simulated and real-world datasets demonstrate that CoLC achieves superior perception-communication
trade-offs and remains robust under heterogeneous model settings.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/collaborative-perception|Collaborative Perception]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]

## Source note

- [[sources/1671 - CoLC - Communication-Efficient Collaborative Perception with LiDAR Completion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Yushan, Zhang, Hui, Xia, Qiming, Jin, Yi, Li, Yidong

