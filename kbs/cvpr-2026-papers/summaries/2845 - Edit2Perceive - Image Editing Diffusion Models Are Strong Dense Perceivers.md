---
doc_type: short
full_text: sources/2845 - Edit2Perceive - Image Editing Diffusion Models Are Strong Dense Perceivers.md
---

# 2845. Edit2Perceive: Image Editing Diffusion Models Are Strong Dense Perceivers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Edit2Perceive: Image Editing Diffusion Models Are Strong Dense Perceivers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Edit2Perceive_Image_Editing_Diffusion_Models_Are_Strong_Dense_Perceivers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Edit2Perceive_Image_Editing_Diffusion_Models_Are_Strong_Dense_Perceivers_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in diffusion transformers have shown remarkable generalization in visual synthesis,
yet most dense perception methods still rely on text-to-image (T2I) generators designed for
stochastic generation. We revisit this paradigm and show that image editing diffusion models are
inherently image-to-image consistent, providing a more suitable foundation for dense perception
task. We introduce Edit2Perceive, a unified diffusion framework that adapts editing models for
depth, normal, and matting. Built upon the FLUX.1 Kontext architecture, our approach employs
full-parameter fine-tuning and a pixel-space consistency loss to enforce structure-preserving
refinement across intermediate denoising states. Moreover, our single-step deterministic inference
yields up to faster runtime while training on relatively small datasets.Extensive experiments
demonstrate comprehensive state-of-the-art results across all three tasks, revealing the strong
potential of editing-oriented diffusion transformers for geometry-aware perception.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2845 - Edit2Perceive - Image Editing Diffusion Models Are Strong Dense Perceivers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Yiqing, Song, Yiren, Shou, Mike Zheng

