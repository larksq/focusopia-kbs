---
doc_type: short
full_text: sources/3350 - SplatSuRe - Selective Super-Resolution for Multi-view Consistent 3D Gaussian Splatting.md
---

# 3350. SplatSuRe: Selective Super-Resolution for Multi-view Consistent 3D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** SplatSuRe: Selective Super-Resolution for Multi-view Consistent 3D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Asthana_SplatSuRe_Selective_Super-Resolution_for_Multi-view_Consistent_3D_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Asthana_SplatSuRe_Selective_Super-Resolution_for_Multi-view_Consistent_3D_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) enables high-quality novel view synthesis, motivating interest in
generating higher-resolution renders than those available during training. A natural strategy is to
apply super-resolution (SR) to low-resolution (LR) input views, but independently enhancing each
image introduces multi-view inconsistencies, leading to blurry renders. Prior methods attempt to
mitigate these inconsistencies through learned neural components, temporally consistent video
priors, or joint optimization on LR and SR views, but all uniformly apply SR across every image. In
contrast, our key insight is that close-up LR views may contain high-frequency information for
regions also captured in more distant views, and that we can use the camera pose relative to scene
geometry to inform where to add SR content. Building from this insight, we propose SplatSuRe, a
method that selectively applies SR content only in undersampled regions lacking high-frequency
supervision, yielding sharper and more consistent results. Across Tanks & Temples, Deep Blending and
Mip-NeRF 360, our approach surpasses baselines in both fidelity and perceptual quality. Notably, our
gains are most significant in localized foreground regions where higher detail is desired.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/3350 - SplatSuRe - Selective Super-Resolution for Multi-view Consistent 3D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Asthana, Pranav, Hanson, Alex, Tu, Allen, Goldstein, Tom, Zwicker, Matthias, Varshney, Amitabh

