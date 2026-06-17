---
doc_type: source
venue: CVPR 2026
paper_index: 447
---

# 0447. Seeing What Matters: Visual Preference Policy Optimization for Visual Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ni_Seeing_What_Matters_Visual_Preference_Policy_Optimization_for_Visual_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ni_Seeing_What_Matters_Visual_Preference_Policy_Optimization_for_Visual_Generation_CVPR_2026_paper.pdf
- Authors: Ni, Ziqi, Liang, Yuanzhi, Li, Rui, Zhou, Yi, Huang, Haibin, Zhang, Chi, Li, Xuelong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0447 - Seeing What Matters - Visual Preference Policy Optimization for Visual Generation]]

## Concepts

- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/safety-alignment|Safety Alignment]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Reinforcement learning (RL) has become a powerful tool for post-training visual generative models,
with Group Relative Policy Optimization (GRPO) increasingly used to align generators with human
preferences. However, existing GRPO pipelines rely on a single scalar reward per sample, treating
each image or video as a holistic entity and ignoring the rich spatial and temporal structure of
visual content. This coarse supervision hinders the correction of localized artifacts and the
modeling of fine-grained perceptual cues. We introduce Visual Preference Policy Optimization (ViPO),
a GRPO variant that lifts scalar feedback into structured, pixel-level advantages. ViPO employs a
Perceptual Structuring Module that uses pretrained vision backbones to construct spatially and
temporally aware advantage maps, redistributing optimization pressure toward perceptually important
regions while preserving the stability of standard GRPO. Across both image and video benchmarks,
ViPO consistently outperforms vanilla GRPO, improving in-domain alignment with human-preference
rewards and enhancing generalization on out-of-domain evaluations. The method is
architecture-agnostic, lightweight, and fully compatible with existing GRPO training pipelines,
providing a more expressive and informative learning signal for visual generation.

