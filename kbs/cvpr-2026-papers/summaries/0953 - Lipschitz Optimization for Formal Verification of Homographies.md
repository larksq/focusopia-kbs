---
doc_type: short
full_text: sources/0953 - Lipschitz Optimization for Formal Verification of Homographies.md
---

# 0953. Lipschitz Optimization for Formal Verification of Homographies

**Source type:** CVPR 2026 accepted paper
**Paper title:** Lipschitz Optimization for Formal Verification of Homographies
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Durand_Lipschitz_Optimization_for_Formal_Verification_of_Homographies_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Durand_Lipschitz_Optimization_for_Formal_Verification_of_Homographies_CVPR_2026_paper.pdf

## Abstract-backed summary

The adoption of vision neural networks in regulated industries requires formal robustness
guarantees, especially in safety-critical domains such as healthcare, autonomous vehicles, and
aerospace. However, current approaches are confined to incomplete statistical verification or
robustness to p-norm and affine transforms, which cover only a narrow subset of perturbations to the
image formation process. In particular, robustness to camera motion remains an open problem despite
being key to deploy many vision applications. We present a formal verification approach that targets
robustness against 3D motion perturbations of the capturing camera. We first establish a closed-form
mapping from camera pose to pixel values. By analyzing the continuity properties of the resulting
homographies, we show that recent work on Lipschitz optimization and piecewise continuity can be
extended to derive tight linear bounds on perturbed pixel values. Our approach applies to scenes
with predominantly planar structure, such as ground planes in augmented reality, road markings and
traffic signs in autonomous driving, or planar workspaces in robotic manipulation. This enables the
first formal verification of projective geometry transforms, without complex simulation, surrogate
networks, or explicit image-formation models. Our implementation achieves up to 89% speedup and 7%
tighter bounds over prior work. We evaluate our method on the VNN-COMP benchmark and reveal
systematic weaknesses to projective perturbations. Finally, we demonstrate a real-world case study
on a safety-critical runway classifier, addressing a key challenge in the certification of learned
models. Data and code are available at https://github.com/jeangud/homography-verification.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0953 - Lipschitz Optimization for Formal Verification of Homographies]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Durand, Jean-Guillaume, Kouvaros, Panagiotis, Gariel, Maxime, Lomuscio, Alessio

