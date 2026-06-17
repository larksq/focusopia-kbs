---
doc_type: short
full_text: sources/1086 - Learning What to Trust - Bayesian Prior-Guided Optimization for Visual Generation.md
---

# 1086. Learning What to Trust: Bayesian Prior-Guided Optimization for Visual Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning What to Trust: Bayesian Prior-Guided Optimization for Visual Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Learning_What_to_Trust_Bayesian_Prior-Guided_Optimization_for_Visual_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Learning_What_to_Trust_Bayesian_Prior-Guided_Optimization_for_Visual_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Group Relative Policy Optimization (GRPO) has emerged as an effective and lightweight framework for
post-training visual generative models. However, its performance is fundamentally limited by the
ambiguity of textual-visual correspondence: a single prompt may validly describe diverse visual
outputs, and a single image or video may support multiple equally correct interpretations. This
many-to-many relationship leads reward models to generate uncertain and weakly discriminative
signals, causing GRPO to underutilize reliable feedback and overfit noisy ones. We introduce
Bayesian Prior-Guided Optimization (BPGO), a novel extension of GRPO that explicitly models reward
uncertainty through a semantic prior anchor. BPGO adaptively modulates optimization trust at two
levels: inter-group Bayesian trust allocation emphasizes updates from groups consistent with the
prior while down-weighting ambiguous ones, and intra-group prior-anchored renormalization sharpens
sample distinctions by expanding confident deviations and compressing uncertain scores.Across both
image and video generation tasks, BPGO delivers consistently stronger semantic alignment, enhanced
perceptual fidelity, and faster convergence than standard GRPO and recent variants.

## Key concepts

- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/1086 - Learning What to Trust - Bayesian Prior-Guided Optimization for Visual Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Ruiying, Liang, Yuanzhi, Huang, Haibin, Yu, Tianshu, Zhang, Chi

