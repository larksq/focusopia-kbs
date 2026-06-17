---
doc_type: short
full_text: sources/1641 - Adaptive Auxiliary Prompt Blending for Target-Faithful Diffusion Generation.md
---

# 1641. Adaptive Auxiliary Prompt Blending for Target-Faithful Diffusion Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Adaptive Auxiliary Prompt Blending for Target-Faithful Diffusion Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Adaptive_Auxiliary_Prompt_Blending_for_Target-Faithful_Diffusion_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Adaptive_Auxiliary_Prompt_Blending_for_Target-Faithful_Diffusion_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based text-to-image (T2I) models have made remarkable progress in generating
photorealistic and semantically rich images. However, when the target concepts lie in low-density
regions of the training distribution, these models often produce semantically misaligned or
structurally inconsistent results. This limitation arises from the long-tailed nature of text-image
datasets, where rare concepts or editing instructions are underrepresented. To address this, we
introduce Adaptive Auxiliary Prompt Blending (AAPB) -- a unified framework that stabilizes the
diffusion process in low-density regions. AAPB leverages auxiliary anchor prompts to provide
semantic support in rare concept generation and structural support in image editing, ensuring
faithful guidance toward the target prompt. Unlike prior heuristic prompt alternation methods, AAPB
derives a closed-form adaptive coefficient that optimally balances the influence between the
auxiliary anchor and the target prompt at each diffusion step. Grounded in Tweedie's identity, our
formulation provides a principled and training-free framework for adaptive prompt blending, ensuring
stable and target-faithful generation. We demonstrate the effectiveness of adaptive interpolation
over fixed interpolation through controlled experiments and empirically show consistent improvements
on the RareBench and FlowEdit datasets, achieving superior semantic accuracy and structural fidelity
compared to prior training-free baselines.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1641 - Adaptive Auxiliary Prompt Blending for Target-Faithful Diffusion Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Kwanyoung, Cha, SeungJu, Ahn, Yebin, Oh, Hyunwoo, Koh, Sungho, Kim, Dong-Jin

