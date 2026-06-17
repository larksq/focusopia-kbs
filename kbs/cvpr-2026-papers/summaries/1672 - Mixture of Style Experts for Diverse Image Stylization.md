---
doc_type: short
full_text: sources/1672 - Mixture of Style Experts for Diverse Image Stylization.md
---

# 1672. Mixture of Style Experts for Diverse Image Stylization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mixture of Style Experts for Diverse Image Stylization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Mixture_of_Style_Experts_for_Diverse_Image_Stylization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Mixture_of_Style_Experts_for_Diverse_Image_Stylization_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based stylization has advanced significantly, yet existing methods are limited to
color-driven transformations, neglecting complex semantics and material details. We introduce
StyleExpert, a semantic-aware framework based on Mixture of Experts (MoE).Our framework employs a
unified style encoder, trained on our large-scale dataset of content-style-stylized triplets, to
embed diverse styles into a consistent latent space. This embedding is then used to condition a
similarity-aware gating mechanism, which dynamically routes styles to specialized experts within the
MoE architecture. Leveraging this MoE architecture, our method adeptly handles diverse styles
spanning multiple semantic levels, from shallow textures to deep semantics. Extensive experiments
show that StyleExpert outperforms existing approaches in preserving semantics and material details,
while generalizing to unseen styles.

## Key concepts

- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1672 - Mixture of Style Experts for Diverse Image Stylization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Shihao, Ouyang, Ziheng, Kang, Yijia, Wang, Qilong, Zhou, Mi, Li, Bo, Cheng, Ming-Ming, Hou, Qibin

