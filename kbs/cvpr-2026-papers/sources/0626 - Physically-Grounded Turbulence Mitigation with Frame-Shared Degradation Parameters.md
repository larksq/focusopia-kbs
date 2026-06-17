---
doc_type: source
venue: CVPR 2026
paper_index: 626
---

# 0626. Physically-Grounded Turbulence Mitigation with Frame-Shared Degradation Parameters

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_Physically-Grounded_Turbulence_Mitigation_with_Frame-Shared_Degradation_Parameters_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_Physically-Grounded_Turbulence_Mitigation_with_Frame-Shared_Degradation_Parameters_CVPR_2026_paper.pdf
- Authors: Xie, Dongxin, Huang, Yan, Xu, Yong, Ji, Hui
- Local PDF: not downloaded

## Linked summary

- [[summaries/0626 - Physically-Grounded Turbulence Mitigation with Frame-Shared Degradation Parameters]]

## Concepts

- [[concepts/image-restoration|Image Restoration]]

## Abstract

Atmospheric turbulence causes spatially varying distortion and blur in long-range imaging, making
restoration highly challenging in real-world applications. Supervised methods rely on synthetic
training data, whose simulated degradation often cannot faithfully reflect real turbulence. Existing
unsupervised methods usually estimate degradation parameters for each frame independently, without
exploiting the shared correlations among frames from the same scene. We propose TMFS, an
optimization-based and physics-grounded method for unsupervised turbulence restoration. TMFS is
based on a physically motivated tilt-then-blur degradation model and represents frame degradations
through a shared turbulence structure. By decomposing the distortion and blur of each frame into a
scene-shared correlation function and per-frame noise maps, TMFS enables cross-frame information
sharing and alleviates the ill-posedness of framewise estimation. Experiments on synthetic and real
datasets demonstrate the effectiveness of TMFS and its strong generalization to real turbulence.

