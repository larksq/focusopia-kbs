---
doc_type: short
full_text: sources/1147 - A Temporal and Content Co-Awareness Latent Diffusion for Controllable Hand Image Generation.md
---

# 1147. A Temporal and Content Co-Awareness Latent Diffusion for Controllable Hand Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** A Temporal and Content Co-Awareness Latent Diffusion for Controllable Hand Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hao_A_Temporal_and_Content_Co-Awareness_Latent_Diffusion_for_Controllable_Hand_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hao_A_Temporal_and_Content_Co-Awareness_Latent_Diffusion_for_Controllable_Hand_CVPR_2026_paper.pdf

## Abstract-backed summary

Controllable hand image generation aims to synthesize geometrically accurate images with consistent
appearance. Recently, diffusion models have been widely applied for hand image synthesis. However,
through input-level fusion or feature-level modulation, existing methods inject control signals with
fixed strength across all timesteps, ignoring the progressive nature of the denoising process. In
this paper, we reveal that the modulation of control signals depends on the denoising state and
condition complexity. Due to distinct semantic distributions and information densities, achieving
effective interaction among these heterogeneous representations remains challenging. To address
this, we propose a Temporal and Content Co-Awareness Latent Diffusion method that introduces a
dual-driven modulation strategy. Specifically, we design a query-based interaction mechanism to
mitigate information redundancy and align semantic distributions. Leveraging cross-domain
interaction, the model infers required control information to dynamically adjust pose and appearance
injection strengths. Furthermore, we design a Pose-Invariant Appearance Encoder that captures both
global appearance consistency and local texture details. Extensive experiments validate our
superiority over state-of-the-art.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1147 - A Temporal and Content Co-Awareness Latent Diffusion for Controllable Hand Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hao, Shuang, Ren, Pengfei, Sun, Haifeng, Pan, Ting, Qi, Qi, Zhang, Lei, Liu, Cong, Liao, Jianxin, Wang, Jingyu

