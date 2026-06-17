---
doc_type: short
full_text: sources/2985 - Bezier Degradation Modeling for LiDAR-based Human Motion Capture.md
---

# 2985. Bezier Degradation Modeling for LiDAR-based Human Motion Capture

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bezier Degradation Modeling for LiDAR-based Human Motion Capture
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/An_Bezier_Degradation_Modeling_for_LiDAR-based_Human_Motion_Capture_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/An_Bezier_Degradation_Modeling_for_LiDAR-based_Human_Motion_Capture_CVPR_2026_paper.pdf

## Abstract-backed summary

LiDAR-based 3D human motion capture has broad applications in fields such as autonomous driving and
robotics, where accurate motion reconstruction is crucial. However, existing methods often struggle
with unstable inputs and severe occlusions, leading to jittery or even failed pose predictions. To
address these challenges, we propose BMLiCap, a coarse-to-fine framework that models motion using
temporally compressible Bezier curves. By reducing control points through a trajectory-preserving
strategy, we obtain a coherent and learning-friendly motion representation. To reconstruct human
actions from LiDAR point-cloud cues, we design a progressive motion-reconstruction module.
Specifically, a Time-scale Motion Transformer (TMT) is introduced to predict motion curves at
multiple temporal scales, and a Multi-level Motion Aggregator (MMA) is utilized to adaptively fuse
the multi-scale curves to recover detailed, temporally coherent poses, effectively bridging
observation gaps caused by occlusions and noise. Across four mainstream benchmarks LiDARHuman26M,
FreeMotion, NoiseMotion, and SLOPER4D, BMLiCap achieves state-of-the-art accuracy and temporal
continuity in complex scenes, demonstrating its ability to compensate for severe occlusions and
reduce prediction jitter.

## Key concepts

- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-object-interaction|Human-Object Interaction]]

## Source note

- [[sources/2985 - Bezier Degradation Modeling for LiDAR-based Human Motion Capture]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: An, Xiaoqi, Zhao, Lin, Li, Jun, Gong, Chen, Yang, Jian

