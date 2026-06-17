---
doc_type: short
full_text: sources/3424 - One-Step Diffusion Transformer for Controllable Real-World Image Super-Resolution.md
---

# 3424. One-Step Diffusion Transformer for Controllable Real-World Image Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** One-Step Diffusion Transformer for Controllable Real-World Image Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fang_One-Step_Diffusion_Transformer_for_Controllable_Real-World_Image_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fang_One-Step_Diffusion_Transformer_for_Controllable_Real-World_Image_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in diffusion-based real-world image super-resolution (Real-ISR) have demonstrated
remarkable perceptual quality, yet the balance between fidelity and controllability remains a
problem: multi-step diffusion-based methods suffer from generative diversity and randomness,
resulting in low fidelity, while one-step methods lose control flexibility due to fidelity-specific
finetuning. In this paper, we present ODTSR, a one-step diffusion transformer based on Qwen-Image
that performs Real-ISR considering fidelity and controllability simultaneously: a newly introduced
visual stream receives low-quality images (LQ) with adjustable noise (Control Noise), and the
original visual stream receives LQs with consistent noise (Prior Noise), forming the Noise-hybrid
Visual Stream (NVS) design. ODTSR further employs Fidelity-aware Adversarial Training (FAA) to
enhance controllability and achieve one-step inference. Extensive experiments demonstrate that ODTSR
not only achieves state-of-the-art (SOTA) performance on generic Real-ISR, but also enables prompt
controllability on challenging scenarios such as real-world scene text image super-resolution
(STISR) of Chinese characters without training on specific datasets.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3424 - One-Step Diffusion Transformer for Controllable Real-World Image Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fang, Yushun, Chen, Yuxiang, Yin, Shibo, Hu, Qiang, Yao, Jiangchao, Zhang, Ya, Zhang, Xiaoyun, Wang, Yanfeng

