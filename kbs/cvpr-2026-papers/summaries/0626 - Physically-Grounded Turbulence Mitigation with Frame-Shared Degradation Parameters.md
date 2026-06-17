---
doc_type: short
full_text: sources/0626 - Physically-Grounded Turbulence Mitigation with Frame-Shared Degradation Parameters.md
---

# 0626. Physically-Grounded Turbulence Mitigation with Frame-Shared Degradation Parameters

**Source type:** CVPR 2026 accepted paper
**Paper title:** Physically-Grounded Turbulence Mitigation with Frame-Shared Degradation Parameters
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_Physically-Grounded_Turbulence_Mitigation_with_Frame-Shared_Degradation_Parameters_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_Physically-Grounded_Turbulence_Mitigation_with_Frame-Shared_Degradation_Parameters_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/0626 - Physically-Grounded Turbulence Mitigation with Frame-Shared Degradation Parameters]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Dongxin, Huang, Yan, Xu, Yong, Ji, Hui

