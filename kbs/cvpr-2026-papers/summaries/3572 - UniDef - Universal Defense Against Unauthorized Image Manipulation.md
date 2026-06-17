---
doc_type: short
full_text: sources/3572 - UniDef - Universal Defense Against Unauthorized Image Manipulation.md
---

# 3572. UniDef: Universal Defense Against Unauthorized Image Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniDef: Universal Defense Against Unauthorized Image Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shao_UniDef_Universal_Defense_Against_Unauthorized_Image_Manipulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shao_UniDef_Universal_Defense_Against_Unauthorized_Image_Manipulation_CVPR_2026_paper.pdf

## Abstract-backed summary

Image protection against unauthorized diffusion-based editing has achieved encouraging progress.
However, existing methods face two critical limitations: (1) They only disturb the denoising
direction at local step, resulting in generated images still retaining original or edited semantics.
(2) Their optimization rely heavily on model-specific gradient, limiting transferable protection
across different models and tasks. To address these challenges, we propose a Universal Defense
(UniDef) framework for protection against unauthorized image manipulation. Specifically, we first
discover that different variants of diffusion models tend to pursue a consistent distribution
objective during complete denoising process. Based on this discovery, we design Consistent
Distribution Deviation strategy to perturb the diffusion direction at the global denoising, thereby
disrupting the overall image semantics. Furthermore, to mitigate model dependency, we devise a
Finite Difference-based Jacobian Estimation module to approximate the global gradient in a
model-agnostic manner, thus ensuring more transferable protection. Benefiting from the above
designs, our method yields generated images no longer preserve the image semantic while possessing
excellent generalization. Extensive experiments demonstrate that our UniDef not only outperforms
existing methods, but also exhibits universal protection across diverse models and tasks.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/3572 - UniDef - Universal Defense Against Unauthorized Image Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shao, Mingwen, Meng, Lingzhuang, Lv, Xiang, Wu, Mengyao, Chen, Xinyuan, Zhang, Qiao, Liu, Chang, Qiao, Yuanjian, Dong, Chao

