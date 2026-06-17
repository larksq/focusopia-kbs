---
doc_type: short
full_text: sources/2936 - Progress-Think - Semantic Progress Reasoning for Vision-Language Navigation.md
---

# 2936. Progress-Think: Semantic Progress Reasoning for Vision-Language Navigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Progress-Think: Semantic Progress Reasoning for Vision-Language Navigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Progress-Think_Semantic_Progress_Reasoning_for_Vision-Language_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Progress-Think_Semantic_Progress_Reasoning_for_Vision-Language_Navigation_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Navigation requires agents to act coherently over long horizons by understanding not
only local visual context but also how far they have advanced within a multi-step
instruction.However, recent Vision-Language-Action models focus on direct action prediction and
earlier progress methods predict numeric achievements; both overlook the monotonic co-progression
property of the observation and instruction sequences.Building on this insight, Progress-Think
introduces semantic progress reasoning, predicting instruction-style progress from visual
observations to enable more accurate navigation.To achieve this without annotations, we propose a
three-stage framework.In the initial stage, Self-Aligned Progress Pretraining bootstraps a reasoning
module via a novel differentiable alignment between visual history and instruction prefixes.Then,
Progress-Guided Policy Pretraining injects learned progress states into the navigation context,
guiding the policy toward consistent actions.Finally, Progress-Policy Co-Finetuning jointly
optimizes both modules with tailored progress-aware reinforcement objectives.Experiments on R2R-CE
and RxR-CE show substantial gains in success, efficiency, and interpretability, demonstrating
semantic progress provides a more consistent and generalizable representation of navigation
advancement.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-navigation|Vision-Language Navigation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2936 - Progress-Think - Semantic Progress Reasoning for Vision-Language Navigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Shuo, Wang, Yucheng, Lian, Guoxin, Wang, Yongcai, Chen, Maiyue, Wang, Kaihui, Zhang, Bo, Su, Zhizhong, Zhou, Yutian, Li, Wanting, Li, Deying, Fan, Zhaoxin

