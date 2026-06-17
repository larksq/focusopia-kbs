---
doc_type: short
full_text: sources/2561 - SimRecon - SimReady Compositional Scene Reconstruction from Real Videos.md
---

# 2561. SimRecon: SimReady Compositional Scene Reconstruction from Real Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** SimRecon: SimReady Compositional Scene Reconstruction from Real Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xia_SimRecon_SimReady_Compositional_Scene_Reconstruction_from_Real_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xia_SimRecon_SimReady_Compositional_Scene_Reconstruction_from_Real_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

Compositional scene reconstruction seeks to create object-centric representations rather than
holistic scenes from real-world videos, which is natively applicable for simulation and interaction.
Conventional compositional reconstruction approaches primarily emphasize on visual appearance and
show limited generalization ability to real-world scenarios. In this paper, we propose SimRecon, a
framework that realizes a "Perception-Generation-Simulation" pipeline towards cluttered scene
reconstruction, which first conducts scene-level semantic reconstruction from video input, then
performs single-object generation, and finally assembles these assets in the simulator. However,
naively combining these three stages leads to visual infidelity of generated assets and physical
implausibility of the final scene, a problem particularly severe for complex scenes. Thus, we
further propose two bridging modules between the three stages to address this problem. To be
specific, for the transition from Perception to Generation, critical for visual fidelity, we
introduce Active Viewpoint Optimization, which actively searches in 3D space to acquire optimal
projected images as conditions for single-object completion. Moreover, for the transition from
Generation to Simulation, essential for physical plausibility, we propose a Scene Graph Synthesizer,
which guides the construction from scratch in 3D simulators, mirroring the native, constructive
principle of the real world. Extensive experiments on the ScanNet dataset validate our method's
superior performance over previous state-of-the-art approaches.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/2561 - SimRecon - SimReady Compositional Scene Reconstruction from Real Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xia, Chong, Zhu, Kai, Wang, Zizhuo, Liu, Fangfu, Zhang, Zhizheng, Duan, Yueqi

