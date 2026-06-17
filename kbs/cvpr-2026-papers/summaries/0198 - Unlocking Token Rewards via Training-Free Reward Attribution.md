---
doc_type: short
full_text: sources/0198 - Unlocking Token Rewards via Training-Free Reward Attribution.md
---

# 0198. Unlocking Token Rewards via Training-Free Reward Attribution

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unlocking Token Rewards via Training-Free Reward Attribution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Unlocking_Token_Rewards_via_Training-Free_Reward_Attribution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Unlocking_Token_Rewards_via_Training-Free_Reward_Attribution_CVPR_2026_paper.pdf

## Abstract-backed summary

In this paper, we propose an extremely efficient, training-free method to extract token-level reward
signals directly from an existing deep reward model. Our core idea is to attribute the overall
process reward to individual tokens by estimating each token's influence. This influence is defined
as the change in the final macroscopic reward (e.g., the process reward) when a token is replaced
with a semantically null token. Naively calculating this influence is computationally infeasible,
requiring N forward passes through the PRM for an N-token sequence. We overcome this bottleneck by
proposing a highly efficient gradient-based estimator. Specifically, we use a first-order Taylor
approximation, which simplifies the influence calculation to the inner product of the difference
between the token embedding and the null token embedding, and the gradient of the reward with
respect to the token embedding. This requires only a single forward and backward pass. The resulting
token-level rewards enable standard RL algorithms to perform precise credit assignment without
requiring additional reward model training. Experiments on challenging reasoning benchmarks
demonstrate that our method substantially improves policy optimization efficiency and enhances the
generalization of LLM reasoning capabilities. Our P2T outperforms the outcome reward by +4.9% on
MathVista for Qwen2.5-VL-7B-Instruct, and +11.5% on AIME24 for Qwen2.5-Math-7B. The code is
available at: https://github.com/JIA-Lab-research/P2T.

## Key concepts

- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]

## Source note

- [[sources/0198 - Unlocking Token Rewards via Training-Free Reward Attribution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Sitong, Tan, Haoru, Xia, Bin, Zhang, Xichen, Li, Jingyao, Zhang, Shaofeng, Qi, Xiaojuan, Yu, Bei, Jia, Jiaya

