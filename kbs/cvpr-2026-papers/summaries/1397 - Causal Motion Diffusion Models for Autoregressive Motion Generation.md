---
doc_type: short
full_text: sources/1397 - Causal Motion Diffusion Models for Autoregressive Motion Generation.md
---

# 1397. Causal Motion Diffusion Models for Autoregressive Motion Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Causal Motion Diffusion Models for Autoregressive Motion Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Causal_Motion_Diffusion_Models_for_Autoregressive_Motion_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Causal_Motion_Diffusion_Models_for_Autoregressive_Motion_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in motion diffusion models have substantially improved the realism of human motion
synthesis. However, existing approaches fall into two categories: full-sequence diffusion models
with bidirectional generation, which limit temporal causality and real-time applicability, and
autoregressive models, which are vulnerable to instability and error accumulation. In this work, we
present Causal Motion Diffusion Models (CMDM), a unified framework for autoregressive motion
generation based on a causal diffusion transformer that operates in a semantically aligned latent
space. CMDM builds upon a Motion-Language-Aligned Causal VAE (MAC-VAE), which encodes motion
sequences into temporally causal latent representations. On top of this latent representation, an
autoregressive diffusion transformer is trained using causal diffusion forcing to perform temporally
ordered denoising across motion frames. To achieve fast inference, we introduce a frame-wise
sampling schedule with causal uncertainty, where each subsequent frame is predicted from partially
denoised previous frames. The resulting framework supports high-quality text-to-motion generation,
streaming synthesis, and long-horizon motion generation at interactive rates. Experiments on
HumanML3D and SnapMoGen demonstrate that CMDM outperforms existing diffusion and autoregressive
models in both semantic fidelity and temporal smoothness, while substantially reducing inference
latency.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]

## Source note

- [[sources/1397 - Causal Motion Diffusion Models for Autoregressive Motion Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Qing, Watanabe, Akihisa, Fujiwara, Kent

