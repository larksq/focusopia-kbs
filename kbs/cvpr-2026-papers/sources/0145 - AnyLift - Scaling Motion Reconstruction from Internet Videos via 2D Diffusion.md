---
doc_type: source
venue: CVPR 2026
paper_index: 145
---

# 0145. AnyLift: Scaling Motion Reconstruction from Internet Videos via 2D Diffusion

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_AnyLift_Scaling_Motion_Reconstruction_from_Internet_Videos_via_2D_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AnyLift_Scaling_Motion_Reconstruction_from_Internet_Videos_via_2D_Diffusion_CVPR_2026_paper.pdf
- Authors: Li, Hongjie, Yu, Heng, Li, Jiaman, Yu, Hong-Xing, Adeli, Ehsan, Liu, C. Karen, Wu, Jiajun
- Local PDF: not downloaded

## Linked summary

- [[summaries/0145 - AnyLift - Scaling Motion Reconstruction from Internet Videos via 2D Diffusion]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/human-object-interaction|Human-Object Interaction]]

## Abstract

Reconstructing 3D human motion and human-object interactions (HOI) from Internet videos is a
fundamental step toward building large-scale datasets of human behavior. Existing methods struggle
to recover globally consistent 3D motion under dynamic cameras, especially for motion types
underrepresented in current motion-capture datasets, and face additional difficulty recovering
coherent human-object interactions in 3D. We introduce a two-stage framework leveraging 2D diffusion
that reconstructs 3D human motion and HOI from Internet videos. In the first stage, we synthesize
multi-view 2D motion data for each domain, leveraging 2D keypoints extracted from Internet videos to
incorporate human motions that rarely appear in existing MoCap datasets. In the second stage, a
camera-conditioned multi-view 2D motion diffusion model is trained on the domain-specific synthetic
data to recover 3D human motion and 3D HOI in the world space. We demonstrate the effectiveness of
our method on Internet videos featuring challenging motions such as gymnastics, as well as
in-the-wild HOI videos, and show that it outperforms prior work in producing realistic human motion
and human-object interaction.

