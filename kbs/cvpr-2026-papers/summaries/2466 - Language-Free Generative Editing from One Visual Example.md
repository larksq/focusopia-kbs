---
doc_type: short
full_text: sources/2466 - Language-Free Generative Editing from One Visual Example.md
---

# 2466. Language-Free Generative Editing from One Visual Example

**Source type:** CVPR 2026 accepted paper
**Paper title:** Language-Free Generative Editing from One Visual Example
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Elezabi_Language-Free_Generative_Editing_from_One_Visual_Example_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Elezabi_Language-Free_Generative_Editing_from_One_Visual_Example_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-guided diffusion models have advanced image editing by enabling intuitive control through
language. However, despite their strong capabilities, we surprisingly find that SOTA methods
struggle with simple, everyday transformations such as rain or blur. We attribute this limitation to
weak and inconsistent textual supervision during training, which leads to poor alignment between
language and vision. Existing solutions often rely on extra finetuning or stronger text
conditioning, but suffer from high data and computational requirements. We argue that
diffusion-based editing capabilities aren't lost but merely hidden from text. The door to
cost-efficient visual editing remains open, and the key lies in a vision-centric paradigm that
perceives and reasons about visual change as humans do, beyond words. Inspired by this, we introduce
Visual Diffusion Conditioning (VDC), a training-free framework that learns conditioning signals
directly from visual examples for precise, language-free image editing. Given a paired example--one
image with and one without the target effect--VDC derives a visual condition that captures the
transformation and steers generation through a novel condition-steering mechanism. An accompanying
inversion-correction step mitigates reconstruction errors during DDIM inversion, preserving fine
detail and realism. Across diverse tasks, VDC outperforms both training-free and fully fine-tuned
text-based editing methods. The code and models are open-sourced at
https://omaralezaby.github.io/vdc/

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/2466 - Language-Free Generative Editing from One Visual Example]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Elezabi, Omar, Zamfir, Eduard, Wu, Zongwei, Timofte, Radu

