---
doc_type: short
full_text: sources/1242 - MoCapAnything - Unified 3D Motion Capture for Arbitrary Skeletons from Monocular Videos.md
---

# 1242. MoCapAnything: Unified 3D Motion Capture for Arbitrary Skeletons from Monocular Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** MoCapAnything: Unified 3D Motion Capture for Arbitrary Skeletons from Monocular Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gong_MoCapAnything_Unified_3D_Motion_Capture_for_Arbitrary_Skeletons_from_Monocular_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gong_MoCapAnything_Unified_3D_Motion_Capture_for_Arbitrary_Skeletons_from_Monocular_CVPR_2026_paper.pdf

## Abstract-backed summary

Motion capture now underpins content creation far beyond digital humans, yet most pipelines remain
species- or template-specific. We formalize this gap as Category-Agnostic Motion Capture (CAMoCap):
given a monocular video and an arbitrary rigged 3D asset as a prompt, the goal is to reconstruct a
rotation-based animation (e.g., BVH) that directly drives the specific asset. We present
MoCapAnything, a reference-guided, factorized framework that first predicts 3D joint trajectories
and then recovers asset-specific rotations via constraint-aware Inverse Kinematics (IK) Fitting.
MoCapAnything comprises three learnable modules and a lightweight IK stage: a Reference Prompt
Encoder that distills per-joint queries from the asset's skeleton, mesh, and rendered image set; a
Video Feature Extractor that computes dense visual descriptors and reconstructs a coarse 4D
deforming mesh to bridge the modality gap between RGB tokens and the point-cloud-like joint space;
and a Unified Motion Decoder that fuses these cues to produce temporally coherent trajectories. We
also curate Truebones Zoo with 1,038 motion clips, each providing a standardized
skeleton-mesh-rendered-video triad. Experiments on in-domain benchmarks and in-the-wild videos show
that MoCapAnything delivers high-quality skeletal animations and exhibits non-trivial cross-species
retargeting across heterogeneous rigs, offering a scalable path toward prompt-based 3D motion
capture for arbitrary assets. The codes are available on our project page:
https://animotionlab.github.io/MoCapAnything/

## Key concepts

- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/1242 - MoCapAnything - Unified 3D Motion Capture for Arbitrary Skeletons from Monocular Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gong, Kehong, Wen, Zhengyu, He, Weixia, Xu, Mingxi, Wang, Qi, Zhang, Ning, Li, Zhengyu, Lian, Dongze, Zhao, Wei, He, Xiaoyu, Zhang, Mingyuan

