---
doc_type: short
full_text: sources/3569 - Agentic Retoucher for Text-To-Image Generation.md
---

# 3569. Agentic Retoucher for Text-To-Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Agentic Retoucher for Text-To-Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shen_Agentic_Retoucher_for_Text-To-Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shen_Agentic_Retoucher_for_Text-To-Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-image (T2I) diffusion models such as SDXL and FLUX have achieved impressive photorealism,
yet small-scale distortions remain pervasive in limbs, face, text and so on. Existing refinement
approaches either perform costly iterative re-generation or rely on vision-language models (VLMs)
with weak spatial grounding, leading to semantic drift and unreliable local edits. To close this
gap, we propose **Agentic Retoucher**, a hierarchical decision-driven framework that reformulates
post-generation correction as a human-like *perception-reasoning-action* loop.Specifically, we
design (1) a **perception agent** that learns contextual saliency for fine-grained distortion
localization under text-image consistency cues, (2) a **reasoning agent** that performs
human-aligned inferential diagnosis via progressive preference alignment, and (3) an **action
agent** that adaptively plans localized inpainting guided by user preference. This design integrates
perceptual evidence, linguistic reasoning, and controllable correction into a unified,
self-corrective decision process. To enable fine-grained supervision and quantitative evaluation, we
further construct **GenBlemish-27K**, a dataset of 6K T2I images with 27K annotated artifact regions
across 12 categories.Extensive experiments demonstrate that Agentic Retoucher consistently
outperforms state-of-the-art methods in perceptual quality, distortion localization and human
preference alignment, establishing a new paradigm for self-corrective and perceptually reliable T2I
generation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3569 - Agentic Retoucher for Text-To-Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shen, Shaocheng, Liang, Jianfeng, Cai, Chunlei, Geng, Cong, Duan, Huiyu, Zhang, Xiaoyun, Hu, Qiang, Zhai, Guangtao

