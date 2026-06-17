---
doc_type: short
full_text: sources/3661 - EffectMaker - Unifying Reasoning and Generation for Customized Visual Effect Creation.md
---

# 3661. EffectMaker: Unifying Reasoning and Generation for Customized Visual Effect Creation

**Source type:** CVPR 2026 accepted paper
**Paper title:** EffectMaker: Unifying Reasoning and Generation for Customized Visual Effect Creation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_EffectMaker_Unifying_Reasoning_and_Generation_for_Customized_Visual_Effect_Creation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_EffectMaker_Unifying_Reasoning_and_Generation_for_Customized_Visual_Effect_Creation_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual effects (VFX) are essential for enhancing the expressiveness and creativity of video content,
yet producing high-quality effects typically requires expert knowledge and costly production
pipelines. Existing AIGC systems face significant challenges in VFX generation due to the scarcity
of effect-specific data and the inherent difficulty of modeling supernatural or stylized effects.
Moreover, these approaches often require per-effect fine-tuning, which severely limits their
scalability and generalization to novel VFX. In this work, we present EffectMaker, a unified
reasoning-generation framework that enables reference-based VFX customization. EffectMaker employs a
multimodal large language model to interpret high-level effect semantics and reason about how they
should adapt to a target subject, while a diffusion transformer leverages in-context learning to
capture fine-grained visual cues from reference videos. These two components form a semantic-visual
dual-path guidance mechanism that enables accurate, controllable, and effect-consistent synthesis
without per-effect fine-tuning. Furthermore, we construct EffectData, the largest high-quality
synthetic VFX dataset to date, containing 130k videos across 3k VFX categories, to improve
generalization and scalability. Experiments show that EffectMaker achieves superior visual quality
and effect consistency over state-of-the-art baselines, offering a scalable and flexible paradigm
for customized VFX generation. Project page: https://effectmaker.github.io.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3661 - EffectMaker - Unifying Reasoning and Generation for Customized Visual Effect Creation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Shiyuan, Li, Ruihuang, Tao, Jiale, Shao, Shuai, Lu, Qinglin, Liao, Jing

