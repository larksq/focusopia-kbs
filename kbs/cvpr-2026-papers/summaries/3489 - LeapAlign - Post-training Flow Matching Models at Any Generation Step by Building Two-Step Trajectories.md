---
doc_type: short
full_text: sources/3489 - LeapAlign - Post-training Flow Matching Models at Any Generation Step by Building Two-Step Trajectories.md
---

# 3489. LeapAlign: Post-training Flow Matching Models at Any Generation Step by Building Two-Step Trajectories

**Source type:** CVPR 2026 accepted paper
**Paper title:** LeapAlign: Post-training Flow Matching Models at Any Generation Step by Building Two-Step Trajectories
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_LeapAlign_Post-training_Flow_Matching_Models_at_Any_Generation_Step_by_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_LeapAlign_Post-training_Flow_Matching_Models_at_Any_Generation_Step_by_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper focuses on the alignment of flow-matching models with human preference. A promising way
is fine-tuning by directly backpropagating reward signals through the differentiable generation
process of flow matching. However, backpropagating through long trajectories results in prohibitive
memory costs and gradient explosion. Therefore, direct-gradient methods struggle to update early
generation steps, which are crucial for determining the global structure of the final image. To
address this issue, we introduce LeapAlign, a fine-tuning method that reduces computational cost and
enables direct gradient propagation from reward to early generation steps. Specifically, we shorten
the long trajectory into only two steps by designing two consecutive leaps, each skipping multiple
ODE sampling steps and predicting future latents in a single step. By randomizing the start and end
timesteps of the leaps, LeapAlign leads to efficient and stable model updates at any generation
step. To better use such shortened trajectories, we assign higher training weights to those that are
more consistent with the long generation path. To further enhance gradient stability, we reduce the
weights of gradient terms with large magnitude, instead of completely removing them as done in
previous works. When fine-tuning the Flux model, LeapAlign consistently outperforms state-of-the-art
GRPO-based and direct-gradient methods across various metrics, achieving superior image quality and
image-text alignment.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3489 - LeapAlign - Post-training Flow Matching Models at Any Generation Step by Building Two-Step Trajectories]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Zhanhao, Yang, Tao, Wu, Jie, Feng, Chengjian, Zheng, Liang

