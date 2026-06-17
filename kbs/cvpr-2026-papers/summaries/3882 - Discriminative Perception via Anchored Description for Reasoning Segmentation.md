---
doc_type: short
full_text: sources/3882 - Discriminative Perception via Anchored Description for Reasoning Segmentation.md
---

# 3882. Discriminative Perception via Anchored Description for Reasoning Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Discriminative Perception via Anchored Description for Reasoning Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Discriminative_Perception_via_Anchored_Description_for_Reasoning_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Discriminative_Perception_via_Anchored_Description_for_Reasoning_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Reasoning segmentation increasingly employs reinforcement learning to generate explanatory reasoning
chains that guide Multimodal Large Language Models. While these geometric rewards are primarily
confined to guiding the final localization, they are incapable of discriminating whether the
reasoning process remains anchored on the referred region or strays into irrelevant context. Lacking
this discriminative guidance, the model's reasoning often devolves into unfocused and verbose chains
that ultimately fail to disambiguate and perceive the target in complex scenes. This suggests a need
to complement the RL objective with Discriminative Perception, an ability to actively distinguish a
target from its context. To realize this, we propose DPAD to compel the model to generate a
descriptive caption of the referred object, which is then used to explicitly discriminate by
contrasting the caption's semantic relevance to the referred object against the wider context. By
optimizing for this discriminative capability, the model is forced to focus on the unique attributes
of the target, leading to a more converged and efficient reasoning chain. The descriptive caption
also serves as an interpretability rationale that aligns with the segmentation. Experiments on the
benchmarks confirm the validity of our approach, delivering substantial performance gains, with the
cIoU on ReasonSeg increasing by 3.09% and the reasoning chain length decreasing by approximately
42%. Code is available at https://github.com/mrazhou/DPAD.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/reasoning-segmentation|Reasoning Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3882 - Discriminative Perception via Anchored Description for Reasoning Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Tao, Zhou, Qing, Li, Yanliang, Wang, Qi

