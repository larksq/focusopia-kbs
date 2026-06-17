---
doc_type: short
full_text: sources/3696 - Counterfactual VLA - Self-Reflective Vision-Language-Action Model with Adaptive Reasoning.md
---

# 3696. Counterfactual VLA: Self-Reflective Vision-Language-Action Model with Adaptive Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Counterfactual VLA: Self-Reflective Vision-Language-Action Model with Adaptive Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_Counterfactual_VLA_Self-Reflective_Vision-Language-Action_Model_with_Adaptive_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_Counterfactual_VLA_Self-Reflective_Vision-Language-Action_Model_with_Adaptive_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent reasoning-augmented Vision-Language-Action (VLA) models have improved the interpretability of
end-to-end autonomous driving by generating intermediate reasoning traces. Yet these models
primarily describe what they perceive and intend to do, rarely questioning whether their planned
actions are safe or appropriate. This work introduces Counterfactual VLA (CF-VLA), a self-reflective
VLA framework that enables the model to reason about and revise its planned actions before
execution. CF-VLA first generates time-segmented meta-actions that summarize driving intent, and
then performs counterfactual reasoning conditioned on both the meta-actions and the visual context.
This step simulates potential outcomes, identifies unsafe behaviors, and outputs corrected
meta-actions that guide the final trajectory generation. To efficiently obtain such self-reflective
capabilities, we propose a rollout-filter-label pipeline that mines high-value scenes from a base
(non-counterfactual) VLA's rollouts and labels counterfactual reasoning traces for subsequent
training rounds. Experiments on large-scale driving datasets show that CF-VLA improves trajectory
accuracy by up to 17.6%, enhances safety metrics by 20.5%, and exhibits adaptive thinking: it only
enables counterfactual reasoning in challenging scenarios. By transforming reasoning traces from
one-shot descriptions to causal self-correction signals, CF-VLA takes a step toward self-reflective
autonomous driving agents that learn to think before they act.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3696 - Counterfactual VLA - Self-Reflective Vision-Language-Action Model with Adaptive Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Zhenghao, Ding, Wenhao, You, Yurong, Chen, Yuxiao, Luo, Wenjie, Tian, Thomas, Cao, Yulong, Sharma, Apoorva, Xu, Danfei, Ivanovic, Boris, Li, Boyi, Wang, Yan, Pavone, Marco

