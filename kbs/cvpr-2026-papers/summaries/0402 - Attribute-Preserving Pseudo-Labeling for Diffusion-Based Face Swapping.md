---
doc_type: short
full_text: sources/0402 - Attribute-Preserving Pseudo-Labeling for Diffusion-Based Face Swapping.md
---

# 0402. Attribute-Preserving Pseudo-Labeling for Diffusion-Based Face Swapping

**Source type:** CVPR 2026 accepted paper
**Paper title:** Attribute-Preserving Pseudo-Labeling for Diffusion-Based Face Swapping
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kang_Attribute-Preserving_Pseudo-Labeling_for_Diffusion-Based_Face_Swapping_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kang_Attribute-Preserving_Pseudo-Labeling_for_Diffusion-Based_Face_Swapping_CVPR_2026_paper.pdf

## Abstract-backed summary

Face swapping aims to transfer the identity of a source face onto a target face while preserving
target-specific attributes such as pose, expression, lighting, skin tone, and makeup. However, since
real ground truth for face swapping is unavailable, achieving both accurate identity transfer and
high-quality attribute preservation remains challenging. Recent diffusion-based approaches attempt
to improve visual fidelity through conditional inpainting on masked target images, but the masked
condition removes crucial appearance cues, resulting in plausible yet misaligned attributes. To
address this limitation, we propose APPLE (Attribute-Preserving Pseudo-Labeling), a fully
diffusion-based teacher-student framework for attribute-preserving face swapping. Our approach
introduces a teacher design to produce pseudo-labels aligned with the target attributes through (1)
a conditional deblurring formulation that improves the preservation of global attributes such as
skin tone and illumination, and (2) an attribute-aware inversion scheme that further enhances
fine-grained attribute preservation such as makeup. APPLE conditions the student on clean
pseudo-labels rather than degraded masked inputs, enabling more faithful attribute preservation. As
a result, APPLE achieves state-of-the-art performance in attribute preservation while maintaining
competitive identity transferability.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0402 - Attribute-Preserving Pseudo-Labeling for Diffusion-Based Face Swapping]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kang, Jiwon, Choi, Yeji, Lee, JoungBin, Jang, Wooseok, Choi, Jinhyeok, Kang, Taekeun, Park, Yongjae, Kim, Myungin, Kim, Seungryong

