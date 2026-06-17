---
doc_type: short
full_text: sources/2646 - Accelerating Diffusion-based Video Editing via Heterogeneous Caching - Beyond Full Computing at Sampled Denoising Timestep.md
---

# 2646. Accelerating Diffusion-based Video Editing via Heterogeneous Caching: Beyond Full Computing at Sampled Denoising Timestep

**Source type:** CVPR 2026 accepted paper
**Paper title:** Accelerating Diffusion-based Video Editing via Heterogeneous Caching: Beyond Full Computing at Sampled Denoising Timestep
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Accelerating_Diffusion-based_Video_Editing_via_Heterogeneous_Caching_Beyond_Full_Computing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Accelerating_Diffusion-based_Video_Editing_via_Heterogeneous_Caching_Beyond_Full_Computing_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based video editing has emerged as an important paradigm for high-quality and flexible
content generation. However, despite their generality and strong modeling capacity, Diffusion
Transformers (DiT) remain computationally expensive due to the iterative denoising process, posing
challenges for practical deployment. Existing video diffusion acceleration methods primarily exploit
denoising timestep-level feature reuse, which mitigates the redundancy in denoising process, but
overlooks the architectural redundancy within the DiT that many attention operations over
spatio-temporal tokens are redundantly executed, offering little to no incremental contribution to
the model's output. This work introduces HetCache, a training-free diffusion acceleration framework
designed to exploit the inherent heterogeneity in diffusion-based masked video-to-video (MV2V)
generation and editing. Instead of uniformly reuse or randomly sampling tokens, HetCache assesses
the contextual relevance and interaction strength among various types of tokens in designated
computing steps. Guided by spatial priors, it divides the spatial-temporal tokens in DiT model into
context and generative tokens, and selectively caches the context tokens that exhibit the strongest
correlation and most representative semantics with generative ones. This strategy reduces redundant
attention operations while maintaining editing consistency and fidelity. Experiments show that
HetCache achieves a noticeable acceleration, including a 2.67 xlatency speedup and FLOPs reduction
over commonly used foundation models, with negligible degradation in editing quality.

## Key concepts

- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/2646 - Accelerating Diffusion-based Video Editing via Heterogeneous Caching - Beyond Full Computing at Sampled Denoising Timestep]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Tianyi, Lu, Ye, Zhang, Linfeng, Cai, Chen, Gao, Jianjun, Wang, Yi, Yap, Kim-Hui, Chau, Lap-Pui

