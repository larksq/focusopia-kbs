---
doc_type: short
full_text: sources/3915 - Target-Aware Invertible Encoder with Reconstruction Guidance for Infrared Small Target Detection.md
---

# 3915. Target-Aware Invertible Encoder with Reconstruction Guidance for Infrared Small Target Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Target-Aware Invertible Encoder with Reconstruction Guidance for Infrared Small Target Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yan_Target-Aware_Invertible_Encoder_with_Reconstruction_Guidance_for_Infrared_Small_Target_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yan_Target-Aware_Invertible_Encoder_with_Reconstruction_Guidance_for_Infrared_Small_Target_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern detectors typically deepen backbones and rely on aggressive downsampling to harvest
high-level semantics. But this severely degrades low-energy infrared tiny targets via
rescale-induced information loss. This work introduces InvDet, a target-aware invertible encoder
that unifies information preservation and target-aware enhancement within a reconstruction-guided
detection framework. An invertible pathway reconstructs the input from feature latents, exposing
information loss as an optimizable quantity. To decouple detection from irrelevant reconstruction, a
Target-Aware Reconstruction Modulation (TARM) module operates only in the inverse path, gating
high-pass latents and applying a mild gain to low-pass features without altering the forward
detection distribution. In addition, a Geometry-Content Tolerance Metric (GCTM) is proposed to focus
on truly informative regions and yields a pixel-wise weight map that gently regularizes the
reconstruction branch. Our method achieves competitive accuracy on five public infrared benchmarks
while exhibiting strong cross-dataset generalization, providing a principled pathway toward
detection-friendly representation learning for scale-challenged visual regimes.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]
- [[concepts/thermal-imaging|Thermal Imaging]]

## Source note

- [[sources/3915 - Target-Aware Invertible Encoder with Reconstruction Guidance for Infrared Small Target Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yan, Shule, Zhang, Zetian, Ma, Xiao, Ji, Zexuan

