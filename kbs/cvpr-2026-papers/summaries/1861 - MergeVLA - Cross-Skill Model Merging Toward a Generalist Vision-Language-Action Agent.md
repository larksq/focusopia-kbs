---
doc_type: short
full_text: sources/1861 - MergeVLA - Cross-Skill Model Merging Toward a Generalist Vision-Language-Action Agent.md
---

# 1861. MergeVLA: Cross-Skill Model Merging Toward a Generalist Vision-Language-Action Agent

**Source type:** CVPR 2026 accepted paper
**Paper title:** MergeVLA: Cross-Skill Model Merging Toward a Generalist Vision-Language-Action Agent
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fu_MergeVLA_Cross-Skill_Model_Merging_Toward_a_Generalist_Vision-Language-Action_Agent_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fu_MergeVLA_Cross-Skill_Model_Merging_Toward_a_Generalist_Vision-Language-Action_Agent_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent Vision-Language-Action (VLA) models reformulate vision-language models by tuning them with
millions of robotic demonstrations. While they perform well when fine-tuned for a single embodiment
or task family, extending them to multi-skill settings remains challenging: directly merging VLA
experts trained on different tasks results in near-zero success rates. This raises a fundamental
question: what prevents VLAs from mastering multiple skills within one model? With an empirical
decomposition of learnable parameters during VLA fine-tuning, we identify two key sources of
non-mergeability:(1) Finetuning drives LoRA adapters in the VLM backbone toward divergent,
task-specific directions beyond the capacity of existing merging methods to unify.(2) Action experts
develop inter-block dependencies through self-attention feedback, causing task information to spread
across layers and preventing modular recombination.To address these challenges, we present MergeVLA,
a merging-oriented VLA architecture that preserves mergeability by design.MergeVLA introduces
sparsely activated LoRA adapters via task masks to retain consistent parameters and reduce
irreconcilable conflicts in the VLM.Its action expert replaces self-attention with
cross-attention-only blocks to keep specialization localized and composable.When the task is
unknown, it uses a test-time task router to adaptively select the appropriate task mask and expert
head from the initial observation, enabling unsupervised task inference.Across LIBERO, LIBERO-Plus,
RoboTwin, and multi-task experiments on the real SO101 robotic arm, MergeVLA achieves performance
comparable to or even exceeding individually finetuned experts, demonstrating robust generalization
across tasks, embodiments, and environments. Project page: https://mergevla.github.io/

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1861 - MergeVLA - Cross-Skill Model Merging Toward a Generalist Vision-Language-Action Agent]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fu, Yuxia, Zhang, Zhizhen, Zhang, Yuqi, Wang, Zijian, Huang, Zi, Luo, Yadan

