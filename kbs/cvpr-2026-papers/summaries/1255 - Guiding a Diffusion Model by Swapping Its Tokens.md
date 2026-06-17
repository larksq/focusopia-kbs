---
doc_type: short
full_text: sources/1255 - Guiding a Diffusion Model by Swapping Its Tokens.md
---

# 1255. Guiding a Diffusion Model by Swapping Its Tokens

**Source type:** CVPR 2026 accepted paper
**Paper title:** Guiding a Diffusion Model by Swapping Its Tokens
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Guiding_a_Diffusion_Model_by_Swapping_Its_Tokens_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Guiding_a_Diffusion_Model_by_Swapping_Its_Tokens_CVPR_2026_paper.pdf

## Abstract-backed summary

Classifier-Free Guidance (CFG) is a widely used inference-time technique to boost the image quality
of diffusion models. Yet, its reliance on text conditions prevents its use in unconditional
generation. We propose a simple method to enable CFG-like guidance for both conditional and
unconditional generation. The key idea is to generate a perturbed prediction via simple token swap
operations, and use the direction between it and the clean prediction to steer sampling towards
higher-fidelity distributions. In practice, we swap pairs of most semantically dissimilar token
latents in either spatial or channel dimensions. Unlike existing methods that apply perturbation in
a global or less constrained manner, our approach selectively exchanges and recomposes token
latents, allowing finer control over perturbation and its influence on generated samples.
Experiments on MS-COCO 2014, MS-COCO 2017, and ImageNet datasets demonstrate that the proposed
Self-Swap Guidance (SSG), when applied to popular diffusion models, outperforms previous
condition-free methods in image fidelity and prompt alignment under different set-ups. Its
fine-grained perturbation granularity also improves robustness, reducing side-effects across a wider
range of perturbation strengths. Overall, SSG extends CFG to a broader scope of applications
including both conditional and unconditional generation, and can be readily inserted into any
diffusion model as a plug-in to gain immediate improvements.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/1255 - Guiding a Diffusion Model by Swapping Its Tokens]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Weijia, Liu, Yuehao, Guan, Shanyan, Ran, Wu, Ge, Yanhao, Li, Wei, Ma, Chao

