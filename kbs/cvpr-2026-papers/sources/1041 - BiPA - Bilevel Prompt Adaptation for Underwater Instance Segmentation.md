---
doc_type: source
venue: CVPR 2026
paper_index: 1041
---

# 1041. BiPA: Bilevel Prompt Adaptation for Underwater Instance Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_BiPA_Bilevel_Prompt_Adaptation_for_Underwater_Instance_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_BiPA_Bilevel_Prompt_Adaptation_for_Underwater_Instance_Segmentation_CVPR_2026_paper.pdf
- Authors: Ma, Long, Zheng, Haoze, Mao, Yuhang, Liu, Jinyuan, Xu, Chengpei, Xue, Xinwei, Wang, Yi, He, Xiangjian, Wang, Weimin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1041 - BiPA - Bilevel Prompt Adaptation for Underwater Instance Segmentation]]

## Concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Underwater instance segmentation is essential for fine-grained scene understanding. However,
underwater imagery exhibits a strong domain gap from in-air vision due to severe degradation (e.g.,
turbidity). Consequently, despite its general segmentation ability, SAM degrades sharply underwater.
In this work, we propose BiPA, which effectively adapts SAM to the underwater domain. To be
concrete, we construct an underwater SAM with dual prompts and introduce a foreground-attentive
injection block to enhance local foreground representation. We formulate dense prompt learning as a
bilevel optimization, explicitly capturing the mutual dependency between prompt and model. To make
this tractable, we design a two-stage learning strategy. The first stage adapts the dense prompt
itself, updating it with Bayesian optimization to learn efficiently. The second stage fine-tunes the
model parameters under the frozen optimized prompt, which finally enables effective cross-domain
adaptation. Extensive experiments and analyses verify the superiority and efficiency of BiPA. The
code is publicly available at https://github.com/ZeAstra/BiPA.

