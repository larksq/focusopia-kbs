---
doc_type: short
full_text: sources/3060 - Lighting in Motion - Spatiotemporal HDR Lighting Estimation.md
---

# 3060. Lighting in Motion: Spatiotemporal HDR Lighting Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Lighting in Motion: Spatiotemporal HDR Lighting Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bolduc_Lighting_in_Motion_Spatiotemporal_HDR_Lighting_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bolduc_Lighting_in_Motion_Spatiotemporal_HDR_Lighting_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Lighting in Motion (LiMo), a diffusion-based approach to spatiotemporal lighting
estimation. LiMo targets both realistic high-frequency detail prediction and accurate illuminance
estimation. To account for both, we propose generating a set of mirrored and diffuse spheres at
different exposures, based on their 3D positions in the input. Making use of diffusion priors, we
fine-tune powerful existing diffusion models on a large-scale customized dataset of indoor and
outdoor scenes, paired with spatiotemporal light probes. For accurate spatial conditioning, we
demonstrate that depth alone is insufficient and we introduce a new geometric condition to provide
the relative position of the scene to the target 3D position. Finally, we combine diffuse and mirror
predictions at different exposures into a single HDRI map leveraging differentiable rendering.We
thoroughly evaluate our method and design choices to establish LiMo as state-of-the-art for both
spatial control and prediction accuracy.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/inverse-rendering|Inverse Rendering]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/3060 - Lighting in Motion - Spatiotemporal HDR Lighting Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bolduc, Christophe, Philip, Julien, Ma, Li, He, Mingming, Debevec, Paul, Lalonde, Jean-François

