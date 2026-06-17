---
doc_type: short
full_text: sources/1140 - LAOF - Robust Latent Action Learning with Optical Flow Constraints.md
---

# 1140. LAOF: Robust Latent Action Learning with Optical Flow Constraints

**Source type:** CVPR 2026 accepted paper
**Paper title:** LAOF: Robust Latent Action Learning with Optical Flow Constraints
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bu_LAOF_Robust_Latent_Action_Learning_with_Optical_Flow_Constraints_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bu_LAOF_Robust_Latent_Action_Learning_with_Optical_Flow_Constraints_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning latent actions from large-scale videos is crucial for the pre-training of scalable embodied
foundation models, yet existing methods often struggle with action-irrelevant distractors. Although
incorporating action supervision can alleviate these distractions, its effectiveness is restricted
by the scarcity of available action labels. Optical flow represents pixel-level motion between
consecutive frames, naturally suppressing background elements and emphasizing moving objects.
Motivated by this, we propose robust Latent Action learning with Optical Flow constraints (LAOF), a
pseudo-supervised framework that leverages the agent's optical flow as an action-driven signal to
learn latent action representations robust to distractors. Experimental results show that the latent
representations learned by LAOF outperform existing methods on downstream imitation learning and
reinforcement learning tasks. This superior performance arises from optical flow constraints, which
substantially stabilize training and improve the quality of latent representations under extremely
label-scarce conditions, while remaining effective as the proportion of action labels increases to
10%. Importantly, even without action supervision, LAOF matches or surpasses action-supervised
methods trained with 1% of action labels.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/scene-flow-estimation|Scene Flow Estimation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1140 - LAOF - Robust Latent Action Learning with Optical Flow Constraints]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bu, Xizhou, Lyu, Jiexi, Sun, Fulei, Yang, Ruichen, Ma, Zhiqiang, Li, Wei

