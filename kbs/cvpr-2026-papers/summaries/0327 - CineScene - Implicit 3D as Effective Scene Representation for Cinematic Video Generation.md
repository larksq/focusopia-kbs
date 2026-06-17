---
doc_type: short
full_text: sources/0327 - CineScene - Implicit 3D as Effective Scene Representation for Cinematic Video Generation.md
---

# 0327. CineScene: Implicit 3D as Effective Scene Representation for Cinematic Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** CineScene: Implicit 3D as Effective Scene Representation for Cinematic Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_CineScene_Implicit_3D_as_Effective_Scene_Representation_for_Cinematic_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_CineScene_Implicit_3D_as_Effective_Scene_Representation_for_Cinematic_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Cinematic video production requires control over scene-subject composition and camera movement, but
live-action shooting remains costly due to the need for constructing physical sets. To address this,
we introduce the task of cinematic video generation with decoupled scene context: given multiple
images of a static environment, the goal is to synthesize high-quality videos featuring dynamic
subject while preserving the underlying scene consistency and following a user-specified camera
trajectory. We present CineScene, a framework that leverages implicit 3D-aware scene representation
for cinematic video generation. Our key innovation is a novel context conditioning mechanism that
injects 3D-aware features in an implicit way: By encoding scene images into visual representations
through VGGT, CineScene injects spatial priors into a pretrained text-to-video generation model by
additional context concatenation, enabling camera-controlled video synthesis with consistent scenes
and dynamic subjects. To further enhance the model's robustness, we introduce a simple yet effective
random-shuffling strategy for the input scene images during training. To address the lack of
training data, we construct a scene-decoupled dataset with Unreal Engine 5, containing paired videos
of scenes with and without dynamic subjects, panoramic images representing the underlying static
scene, along with their camera trajectories. Experiments show that CineScene achieves
state-of-the-art performance in scene-consistent cinematic video generation, handling large camera
movements and demonstrating generalization across diverse environments.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0327 - CineScene - Implicit 3D as Effective Scene Representation for Cinematic Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Kaiyi, Huang, Yukun, Li, Yu, Bai, Jianhong, Wang, Xintao, Lin, Zinan, Ning, Xuefei, Yu, Jiwen, Wang, Yu, Liu, Xihui

