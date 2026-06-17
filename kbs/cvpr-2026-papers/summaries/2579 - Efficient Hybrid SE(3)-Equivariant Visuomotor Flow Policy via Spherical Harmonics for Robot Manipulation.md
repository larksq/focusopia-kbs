---
doc_type: short
full_text: sources/2579 - Efficient Hybrid SE(3)-Equivariant Visuomotor Flow Policy via Spherical Harmonics for Robot Manipulation.md
---

# 2579. Efficient Hybrid SE(3)-Equivariant Visuomotor Flow Policy via Spherical Harmonics for Robot Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Efficient Hybrid SE(3)-Equivariant Visuomotor Flow Policy via Spherical Harmonics for Robot Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Efficient_Hybrid_SE3-Equivariant_Visuomotor_Flow_Policy_via_Spherical_Harmonics_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Efficient_Hybrid_SE3-Equivariant_Visuomotor_Flow_Policy_via_Spherical_Harmonics_for_CVPR_2026_paper.pdf

## Abstract-backed summary

While existing equivariant methods enhance data efficiency, they suffer from high computational
intensity, reliance on single-modality inputs, and instability when combined with fast-sampling
methods. In this work, we propose E3Flow, a novel framework that addresses the critical limitations
of equivariant diffusion policies. E3Flow overcomes these challenges, successfully unifying
efficient rectified flow with stable, multi-modal equivariant learning for the first time. Our
framework is built upon spherical harmonic representations to ensure rigorous SO(3) equivariance. We
introduce a novel invariant Feature Enhancement Module (FEM) that dynamically fuses hybrid visual
modalities (point clouds and images), injecting rich visual cues into the spherical harmonic
features. We evaluate E3Flow on 8 manipulation tasks from the MimicGen and further conduct 4
real-world experiments to validate its effectiveness in physical environments. Simulation results
show that E3Flow achieves a 3.12% improvement in average success rate over the state-of-the-art
Spherical Diffusion Policy (SDP) while simultaneously delivering a 7x inference speedup. E3Flow thus
demonstrates a new and highly effective trade-off between performance, efficiency, and data
efficiency for robotic policy learning. Code: https://github.com/zql-kk/E3Flow.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2579 - Efficient Hybrid SE(3)-Equivariant Visuomotor Flow Policy via Spherical Harmonics for Robot Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Qinglun, Cheng, Shen, Dan, Tian, Fan, Haoqiang, Liu, Guanghui, Liu, Shuaicheng

