---
doc_type: short
full_text: sources/2052 - Focal-General Diffusion Model with Semantic Consistent Guidance for Sign Language Production.md
---

# 2052. Focal-General Diffusion Model with Semantic Consistent Guidance for Sign Language Production

**Source type:** CVPR 2026 accepted paper
**Paper title:** Focal-General Diffusion Model with Semantic Consistent Guidance for Sign Language Production
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Focal-General_Diffusion_Model_with_Semantic_Consistent_Guidance_for_Sign_Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Focal-General_Diffusion_Model_with_Semantic_Consistent_Guidance_for_Sign_Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Sign Language Production (SLP) aims to translate spoken language into sign sequences, where the main
challenge lies in generating coherent and natural poses from discrete glosses (G2P). Existing G2P
methods typically treat each pose as an indivisible unit, limiting their ability to capture
fine-grained joint-level dependencies and thus degrading pose quality. To address this, we propose
the Focal-General Diffusion Model (FGDM), characterized by a pioneering two-stage denoising
framework that harmonizes local joint-level dependencies and global coherence. Specifically, in the
Focal stage, a novel Adaptive Sign GCN (ASGCN) adaptively models each pose based on contextual
correlations, skeletal topology, and semantic conditions, ensuring precise generation of local
details. In the General stage, a Transformer-based module refines the entire pose sequence to
enhance global coherence and naturalness. Moreover, we introduce a Semantic Consistent Guidance
(SCG) mechanism that seamlessly integrates semantic supervision into diffusion training, enforcing
tighter alignment between generated pose sequences and their intended gloss semantics. Extensive
experiments on PHOENIX14T and USTC-CSL demonstrate that FGDM achieves SOTA performance. Our project
page is available at https://yuyiheng-eu.github.io/fgdm/.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2052 - Focal-General Diffusion Model with Semantic Consistent Guidance for Sign Language Production]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Yiheng, Liu, Sheng, Feng, Yuan, Jin, Zhelun, Jiang, Yining, Xu, Min

