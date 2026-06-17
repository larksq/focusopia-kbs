---
doc_type: short
full_text: sources/4013 - PS-SR - Pseudo-Single-Step Video Super-Resolution via Speculative Diffusion.md
---

# 4013. PS-SR: Pseudo-Single-Step Video Super-Resolution via Speculative Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** PS-SR: Pseudo-Single-Step Video Super-Resolution via Speculative Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_PS-SR_Pseudo-Single-Step_Video_Super-Resolution_via_Speculative_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_PS-SR_Pseudo-Single-Step_Video_Super-Resolution_via_Speculative_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Video Super-Resolution (VSR) fundamentally struggles with a critical trade-off: single-step models
offer unmatched efficiency but often lack the high-frequency detail, creativity, and visual quality
of their multi-step diffusion counterparts, which are computationally prohibitive for practical use.
In this paper, we propose PS-SR, a novel "pseudo" single-step VSR framework that transcends this
trade-off through a computationally asymmetric sampling pipeline. The key to PS-SR lies in its
speculative diffusion mechanism: a powerful base model performs only a single, comprehensive
sampling step, establishing the global structure and content fidelity, after which a lightweight
draft model, directly augmented by the base model's features, speculatively performs subsequent
refinements. Crucially, we further enforce a frequency-domain update rule that constrains these
refinements to exclusively inject high-frequency details, preserving the foundational low-frequency
content and preventing semantic drift across sampling steps. By doing so, PS-SR creates the
"illusion" of a single-step model--delivering the similar inference speeds and input-output content
consistency--while achieving the visual richness and creativity typically reserved for costly
multi-step generative models. We demonstrate that our "pseudo-single-step" paradigm achieves
state-of-the-art quality with a comparable speed to single-step models, paving the way for
real-time, high-fidelity video enhancement. Please refer to our project page for more results:
https://waq2001.github.io/PS-SR-page/.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/4013 - PS-SR - Pseudo-Single-Step Video Super-Resolution via Speculative Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Aiqiu, Qiu, Zhaofan, Yao, Ting, Mei, Tao

