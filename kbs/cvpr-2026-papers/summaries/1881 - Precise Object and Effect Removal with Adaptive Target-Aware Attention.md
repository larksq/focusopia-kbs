---
doc_type: short
full_text: sources/1881 - Precise Object and Effect Removal with Adaptive Target-Aware Attention.md
---

# 1881. Precise Object and Effect Removal with Adaptive Target-Aware Attention

**Source type:** CVPR 2026 accepted paper
**Paper title:** Precise Object and Effect Removal with Adaptive Target-Aware Attention
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Precise_Object_and_Effect_Removal_with_Adaptive_Target-Aware_Attention_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Precise_Object_and_Effect_Removal_with_Adaptive_Target-Aware_Attention_CVPR_2026_paper.pdf

## Abstract-backed summary

Object removal requires eliminating not only the target object but also its associated visual
effects such as shadows and reflections. However, diffusion-based inpainting and removal methods
often introduce artifacts, hallucinate contents, alter background, and struggle to remove object
effects accurately. To address these challenges, we propose ObjectClear, a novel framework that
decouples foreground removal from background reconstruction via an adaptive target-aware attention
mechanism. This design empowers the model to precisely localize and remove both objects and their
effects while maintaining high background fidelity. Moreover, the learned attention maps are
leveraged for an attention-guided fusion strategy during inference, further enhancing visual
consistency. To facilitate the training and evaluation, we construct OBER, a large-scale dataset for
OBject-Effect Removal, which provides paired images with and without object-effects, along with
precise masks for both objects and their effects. The dataset comprises high-quality captured and
simulated data, covering diverse objects, effects, and complex multi-object scenes. Extensive
experiments demonstrate that ObjectClear outperforms prior methods, achieving superior object-effect
removal quality and background fidelity, especially in challenging scenarios.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]

## Source note

- [[sources/1881 - Precise Object and Effect Removal with Adaptive Target-Aware Attention]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Jixin, Wang, Zhouxia, Yang, Peiqing, Zhou, Shangchen

