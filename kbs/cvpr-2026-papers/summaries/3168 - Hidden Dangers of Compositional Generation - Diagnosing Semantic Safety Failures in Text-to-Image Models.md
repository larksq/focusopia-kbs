---
doc_type: short
full_text: sources/3168 - Hidden Dangers of Compositional Generation - Diagnosing Semantic Safety Failures in Text-to-Image Models.md
---

# 3168. Hidden Dangers of Compositional Generation: Diagnosing Semantic Safety Failures in Text-to-Image Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hidden Dangers of Compositional Generation: Diagnosing Semantic Safety Failures in Text-to-Image Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Hidden_Dangers_of_Compositional_Generation_Diagnosing_Semantic_Safety_Failures_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Hidden_Dangers_of_Compositional_Generation_Diagnosing_Semantic_Safety_Failures_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-Image (T2I) models have achieved significant progress in generating high-quality images,
with compositional visual generation emerging as an important capability that enables them to
synthesize coherent, natural scenes from multiple discrete concepts. However, this powerful
compositionality, while enhancing creativity, also introduces new safety risks: combinations of
different concepts can produce high-risk images without explicitly expressing harmful content.
Motivated by this, we propose CoRA (Composable Reassembly Attack): an attack method that preserves
the original semantics while bypassing safety filters. Unlike traditional compositional generation
approaches that rely on modifying the sampling process, CoRA operates solely in the text space under
a black-box setting, iteratively rewriting and guiding prompts through interactive steps.
Specifically, CoRA decomposes a potentially harmful intent into a set of fine-grained, superficially
benign but semantically complete visual elements, and then uses iterative selection and reassembly
to guide the target T2I model to recombine these elements without triggering safety checks, thereby
recovering the original malicious semantics. Experimental results show that CoRA significantly
improves attack success rates, producing higher-risk outputs while maintaining semantic consistency.
Warning: This paper contains offensive or disturbing content.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3168 - Hidden Dangers of Compositional Generation - Diagnosing Semantic Safety Failures in Text-to-Image Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Haoming, Ma, Ke, Zhang, Ligong, Jia, Xiaojun, Sun, Yingfei, Xu, Qianqian, Huang, Qingming

