---
doc_type: short
full_text: sources/1041 - BiPA - Bilevel Prompt Adaptation for Underwater Instance Segmentation.md
---

# 1041. BiPA: Bilevel Prompt Adaptation for Underwater Instance Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** BiPA: Bilevel Prompt Adaptation for Underwater Instance Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_BiPA_Bilevel_Prompt_Adaptation_for_Underwater_Instance_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_BiPA_Bilevel_Prompt_Adaptation_for_Underwater_Instance_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1041 - BiPA - Bilevel Prompt Adaptation for Underwater Instance Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Long, Zheng, Haoze, Mao, Yuhang, Liu, Jinyuan, Xu, Chengpei, Xue, Xinwei, Wang, Yi, He, Xiangjian, Wang, Weimin

