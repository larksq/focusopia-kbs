---
doc_type: short
full_text: sources/1368 - Unsafe2Safe - Controllable Image Anonymization for Downstream Utility.md
---

# 1368. Unsafe2Safe: Controllable Image Anonymization for Downstream Utility

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unsafe2Safe: Controllable Image Anonymization for Downstream Utility
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dinh_Unsafe2Safe_Controllable_Image_Anonymization_for_Downstream_Utility_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dinh_Unsafe2Safe_Controllable_Image_Anonymization_for_Downstream_Utility_CVPR_2026_paper.pdf

## Abstract-backed summary

Large-scale image datasets frequently contain identifiable or sensitive content, raising privacy
risks when training models that may memorize and leak such information. We present Unsafe2Safe, a
fully automated pipeline that detects privacy-prone images and rewrites only their sensitive regions
using multimodally guided diffusion editing. Unsafe2Safe operates in two stages. Stage 1 uses a
vision-language model to (i) inspect images for privacy risks, (ii) generate paired private and
public captions that respectively include and omit sensitive attributes, and (iii) prompt a large
language model to produce structured, identity-neutral edit instructions conditioned on the public
caption. Stage 2 employs instruction-driven diffusion editors to apply these dual textual prompts,
producing privacy-safe images that preserve global structure and task-relevant semantics while
neutralizing private content. To measure anonymization quality, we introduce a unified evaluation
suite covering Quality, Cheating, Privacy, and Utility dimensions. Across MS-COCO, Caltech101 and
MIT Indoor67, Unsafe2Safe reduces face similarity, text similarity, and demographic predictability
by large margins, while maintaining downstream model accuracy comparable to training on raw data.
Fine-tuning diffusion editors on our automatically generated triplets (private caption, public
caption, edit instruction) further improves both privacy protection and semantic fidelity.
Unsafe2Safe provides a scalable, principled solution for constructing large, privacy-safe datasets
without sacrificing visual consistency or downstream utility.

## Key concepts

- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/privacy-preserving-vision|Privacy-Preserving Vision]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1368 - Unsafe2Safe - Controllable Image Anonymization for Downstream Utility]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dinh, Minh, Jin, SouYoung

