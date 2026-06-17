---
doc_type: short
full_text: sources/1711 - Physically Inspired Gaussian Splatting for HDR Novel View Synthesis.md
---

# 1711. Physically Inspired Gaussian Splatting for HDR Novel View Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Physically Inspired Gaussian Splatting for HDR Novel View Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zeng_Physically_Inspired_Gaussian_Splatting_for_HDR_Novel_View_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zeng_Physically_Inspired_Gaussian_Splatting_for_HDR_Novel_View_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

High dynamic range novel view synthesis (HDR-NVS) reconstructs scenes with dynamic details by fusing
multi-exposure low dynamic range (LDR) views, yet it struggles to capture ambient
illumination-dependent appearance. Implicitly supervising HDR content by constraining tone-mapped
results fails in correcting abnormal HDR values, and results in limited gradients for Gaussians in
under/over-exposed regions. To this end, we introduce PhysHDR-GS, a physically inspired HDR-NVS
framework that models scene appearance via intrinsic reflectance and adjustable ambient
illumination. PhysHDR-GS employs a complementary image-exposure (IE) branch and
Gaussian-illumination (GI) branch to faithfully reproduce standard camera observations and capture
illumination-dependent appearance changes, respectively. During training, the proposed cross-branch
HDR consistency loss provides explicit supervision for HDR content, while an illumination-guided
gradient scaling strategy mitigates exposure-biased gradient starvation and reduces under-densified
representations. Experimental results across realistic and synthetic datasets demonstrate our
superiority in reconstructing HDR details (e.g., a PSNR gain of 2.04 dB over HDR-GS), while
maintaining real-time rendering speed (up to 76 FPS). Code and models are available at
https://huimin-zeng.github.io/PhysHDR-GS/.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/1711 - Physically Inspired Gaussian Splatting for HDR Novel View Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zeng, Huimin, Bai, Yue, Wang, Hailing, Fu, Yun

