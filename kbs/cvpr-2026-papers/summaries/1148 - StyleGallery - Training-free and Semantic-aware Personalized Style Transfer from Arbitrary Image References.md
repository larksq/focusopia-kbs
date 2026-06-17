---
doc_type: short
full_text: sources/1148 - StyleGallery - Training-free and Semantic-aware Personalized Style Transfer from Arbitrary Image References.md
---

# 1148. StyleGallery: Training-free and Semantic-aware Personalized Style Transfer from Arbitrary Image References

**Source type:** CVPR 2026 accepted paper
**Paper title:** StyleGallery: Training-free and Semantic-aware Personalized Style Transfer from Arbitrary Image References
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_StyleGallery_Training-free_and_Semantic-aware_Personalized_Style_Transfer_from_Arbitrary_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_StyleGallery_Training-free_and_Semantic-aware_Personalized_Style_Transfer_from_Arbitrary_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the advancements in diffusion-based image style transfer, existing methods are commonly
limited by 1) semantic gap: the style reference could miss proper content semantics, causing
uncontrollable stylization; 2) reliance on extra constraints (e.g., semantic masks) restricting
applicability; 3) rigid feature associations lacking adaptive global-local alignment, failing to
balance fine-grained stylization and global content preservation. These limitations, particularly
the inability to flexibly leverage style inputs, fundamentally restrict style transfer in terms of
personalization, accuracy, and adaptability.To address these, we propose StyleGallery, a
training-free and semantic-aware framework that supports arbitrary reference images as input and
enables effective personalized customization.It comprises three core stages: semantic region
segmentation (adaptive clustering on latent diffusion features to divide regions without extra
inputs); clustered region matching (block filtering on extracted features for precise alignment);
and style transfer optimization (energy function-guided diffusion sampling with regional style loss
to optimize stylization).Experiments on our introduced benchmark demonstrate that StyleGallery
outperforms state-of-the-art methods in content structure preservation, regional stylization,
interpretability, and personalized customization, particularly when leveraging multiple style
references. The source code and dataset are available at
https://github.com/iiiiiiiword/StyleGallery.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]

## Source note

- [[sources/1148 - StyleGallery - Training-free and Semantic-aware Personalized Style Transfer from Arbitrary Image References]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Boyu, Ye, Yunfan, Liu, Chang, Wu, Weishang, Liu, Fang, Cai, Zhiping

