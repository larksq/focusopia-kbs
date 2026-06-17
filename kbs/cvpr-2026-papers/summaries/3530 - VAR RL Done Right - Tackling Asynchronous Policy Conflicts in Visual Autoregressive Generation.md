---
doc_type: short
full_text: sources/3530 - VAR RL Done Right - Tackling Asynchronous Policy Conflicts in Visual Autoregressive Generation.md
---

# 3530. VAR RL Done Right: Tackling Asynchronous Policy Conflicts in Visual Autoregressive Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** VAR RL Done Right: Tackling Asynchronous Policy Conflicts in Visual Autoregressive Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_VAR_RL_Done_Right_Tackling_Asynchronous_Policy_Conflicts_in_Visual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_VAR_RL_Done_Right_Tackling_Asynchronous_Policy_Conflicts_in_Visual_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual generation is dominated by three paradigms: AutoRegressive (AR), diffusion, and Visual
AutoRegressive (VAR) models. Unlike AR and diffusion, VARs operate on heterogeneous input structures
across their generation steps, which creates severe asynchronous policy conflicts. This issue
becomes particularly acute in reinforcement learning (RL) scenarios, leading to unstable training
and suboptimal alignment. To resolve this, we propose a novel framework to enhance Group Relative
Policy Optimization (GRPO) by explicitly managing these conflicts. Our method integrates three
synergistic components: 1) a stabilizing intermediate reward to guide early-stage generation; 2) a
dynamic time-step reweighting scheme for precise credit assignment; and 3) a novel mask propagation
algorithm, derived from principles of Reward Feedback Learning (ReFL), designed to isolate
optimization effects both spatially and temporally. Our approach demonstrates significant
improvements in sample quality and objective alignment over the vanilla GRPO baseline, enabling
robust and effective optimization for VAR models. Our official page is
https://github.com/ByteVisionLab/NextFlow.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]
- [[concepts/visual-autoregressive-models|Visual Autoregressive Models]]

## Source note

- [[sources/3530 - VAR RL Done Right - Tackling Asynchronous Policy Conflicts in Visual Autoregressive Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Shikun, Qu, Liao, Zhang, Huichao, Liu, Yiheng, Song, Yangyang, Li, Xian, Jiang, Yi, Wang, Xu, Jia, Jia, Du, Daniel K., Wu, Xinglong

