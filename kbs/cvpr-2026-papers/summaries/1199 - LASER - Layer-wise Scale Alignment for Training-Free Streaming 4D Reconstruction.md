---
doc_type: short
full_text: sources/1199 - LASER - Layer-wise Scale Alignment for Training-Free Streaming 4D Reconstruction.md
---

# 1199. LASER: Layer-wise Scale Alignment for Training-Free Streaming 4D Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** LASER: Layer-wise Scale Alignment for Training-Free Streaming 4D Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ding_LASER_Layer-wise_Scale_Alignment_for_Training-Free_Streaming_4D_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ding_LASER_Layer-wise_Scale_Alignment_for_Training-Free_Streaming_4D_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent feed-forward reconstruction models like VGGT and \pi^3 achieve impressive reconstruction
quality but cannot process streaming videos due to quadratic memory complexity, limiting their
practical deployment. While existing streaming methods address this through learned memory
mechanisms or causal attention, they require extensive retraining and may not fully leverage the
strong geometric priors of state-of-the-art offline models. We propose LASER, a training-free
framework that converts an offline reconstruction model into a streaming system byaligning
predictions across consecutive temporal windows. We observe that simple similarity transformation
(Sim(3)) alignment fails due to layer depth misalignment: monocular scale ambiguity causes relative
depth scales of different scene layers to vary inconsistently between windows. To address this, we
introduce layer-wise scale alignment, which segments depth predictions into discrete layers,
computes per-layer scale factors, and propagates them across both adjacent windows and
timestamps.Extensive experiments show that LASER achieves state-of-the-art performance on camera
pose estimation and point map reconstruction while operating at 14 FPS with 6 GB peak memory on a
RTX A6000 GPU, enabling practical deployment for kilometer-scale streaming videos.Our code will be
released publicly.

## Key concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/1199 - LASER - Layer-wise Scale Alignment for Training-Free Streaming 4D Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ding, Tianye, Xie, Yiming, Liang, Yiqing, Chatterjee, Moitreya, Miraldo, Pedro, Jiang, Huaizu

