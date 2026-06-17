---
doc_type: short
full_text: sources/1048 - Gated Condition Injection without Multimodal Attention - Towards Controllable Linear-Attention Transformers.md
---

# 1048. Gated Condition Injection without Multimodal Attention: Towards Controllable Linear-Attention Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Gated Condition Injection without Multimodal Attention: Towards Controllable Linear-Attention Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Gated_Condition_Injection_without_Multimodal_Attention_Towards_Controllable_Linear-Attention_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Gated_Condition_Injection_without_Multimodal_Attention_Towards_Controllable_Linear-Attention_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in diffusion-based controllable visual generation have led to remarkable
improvements in image quality. However, these powerful models are typically deployed on cloud
servers due to their large computational demands, raising serious concerns about user data privacy.
To enable secure and efficient on-device generation, we explore in this paper controllable diffusion
models built upon linear attention architectures, which offer superior scalability and efficiency,
even on edge devices. Yet, our experiments reveal that existing controllable generation frameworks,
such as ControlNet and OminiControl, either lack the flexibility to support multiple heterogeneous
condition types or suffer from slow convergence on such linear-attention models. To address these
limitations, we propose a novel controllable diffusion framework tailored for linear attention
backbones like SANA. The core of our method lies in a unified gated conditioning module working in a
dual-path pipeline, which effectively integrates multi-type conditional inputs, such as spatially
aligned and non-aligned cues. Extensive experiments on multiple tasks and benchmarks demonstrate
that our approach achieves state-of-the-art controllable generation performance based on
linear-attention models, surpassing existing methods in terms of fidelity and controllability.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1048 - Gated Condition Injection without Multimodal Attention - Towards Controllable Linear-Attention Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yuhe, Tan, Zhenxiong, Hu, Yujia, Liu, Songhua, Wang, Xinchao

