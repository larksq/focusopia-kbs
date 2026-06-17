---
doc_type: short
full_text: sources/2058 - GTR-Turbo - Merged Checkpoint is Secretly a Free Teacher for Agentic VLM Training.md
---

# 2058. GTR-Turbo: Merged Checkpoint is Secretly a Free Teacher for Agentic VLM Training

**Source type:** CVPR 2026 accepted paper
**Paper title:** GTR-Turbo: Merged Checkpoint is Secretly a Free Teacher for Agentic VLM Training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wei_GTR-Turbo_Merged_Checkpoint_is_Secretly_a_Free_Teacher_for_Agentic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wei_GTR-Turbo_Merged_Checkpoint_is_Secretly_a_Free_Teacher_for_Agentic_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-turn reinforcement learning (RL) for multi-modal agents built upon vision-language models
(VLMs) is hampered by sparse rewards and long-horizon credit assignment. Recent methods densify the
reward by querying a teacher that provides step-level feedback, e.g., Guided Thought Reinforcement
(GTR) and On-Policy Distillation, but rely on costly, often privileged models as the teacher,
limiting practicality and reproducibility. We introduce GTR-Turbo, a highly efficient upgrade to GTR
that matches its performance without training on or querying an expensive teacher model.
Specifically, GTR-Turbo merges the weights of checkpoints produced during ongoing RL training and
then uses the resulting merged model as a "free" teacher to guide subsequent RL via supervised
fine-tuning or soft logit distillation. This design removes dependence on privileged VLMs (e.g., GPT
or Gemini), mitigates the "entropy collapse" observed in prior work, and maintains stable training.
Across diverse visual agentic tasks, GTR-Turbo improves the accuracy of the baseline model by 10-30%
while reducing wall-clock training time by 50% and compute cost by 60% relative to GTR.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2058 - GTR-Turbo - Merged Checkpoint is Secretly a Free Teacher for Agentic VLM Training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wei, Tong, Yang, Yijun, Zhang, Changhao, Xing, Junliang, Shi, Yuanchun, Lu, Zongqing, Ye, Deheng

