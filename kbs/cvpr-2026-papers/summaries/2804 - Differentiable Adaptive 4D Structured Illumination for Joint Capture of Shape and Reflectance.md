---
doc_type: short
full_text: sources/2804 - Differentiable Adaptive 4D Structured Illumination for Joint Capture of Shape and Reflectance.md
---

# 2804. Differentiable Adaptive 4D Structured Illumination for Joint Capture of Shape and Reflectance

**Source type:** CVPR 2026 accepted paper
**Paper title:** Differentiable Adaptive 4D Structured Illumination for Joint Capture of Shape and Reflectance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ding_Differentiable_Adaptive_4D_Structured_Illumination_for_Joint_Capture_of_Shape_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ding_Differentiable_Adaptive_4D_Structured_Illumination_for_Joint_Capture_of_Shape_CVPR_2026_paper.pdf

## Abstract-backed summary

We present a differentiable framework to adaptively compute 4D illumination conditions with respect
to an object, for efficient, high-quality simultaneous acquisition of its shape and reflectance,
with a unified spatial-angular structured light and a single camera. Using a simple histogram-based
pixel-level probability model for depth and reflectance, we differentiably link the next
illumination condition(s) with a loss that encourages the reduction in depth uncertainty. As new
structured illumination is cast, corresponding image measurements are used to update the uncertainty
at each pixel. Finally, a fine-tuning-based approach reconstructs the depth map and reflectance
parameter maps, by minimizing the differences between all physical measurements and their simulated
counterparts. The effectiveness of our framework is demonstrated on physical objects with wide
variations in shape and appearance. Our depth results compare favorably with state-of-the-art
techniques, while our reflectance results are comparable when validated against photographs.

## Key concepts

- [[concepts/inverse-rendering|Inverse Rendering]]
- [[concepts/material-generation|Material Generation]]

## Source note

- [[sources/2804 - Differentiable Adaptive 4D Structured Illumination for Joint Capture of Shape and Reflectance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ding, Huakeng, Chen, Yaowen, Zhou, Kun, Wu, Hongzhi

