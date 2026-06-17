---
doc_type: short
full_text: sources/3156 - PosterOmni - Generalized Artistic Poster Creation via Task Distillation and Unified Reward Feedback.md
---

# 3156. PosterOmni: Generalized Artistic Poster Creation via Task Distillation and Unified Reward Feedback

**Source type:** CVPR 2026 accepted paper
**Paper title:** PosterOmni: Generalized Artistic Poster Creation via Task Distillation and Unified Reward Feedback
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_PosterOmni_Generalized_Artistic_Poster_Creation_via_Task_Distillation_and_Unified_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_PosterOmni_Generalized_Artistic_Poster_Creation_via_Task_Distillation_and_Unified_CVPR_2026_paper.pdf

## Abstract-backed summary

Image-to-poster generation is a high-demand task requiring not only local adjustments but also
high-level design understanding. Models must generate text, layout, style, and visual elements while
preserving semantic fidelity and aesthetic coherence. The process spans two regimes: local editing,
where ID-driven generation, rescaling, filling, and extending must preserve concrete visual
entities; and global creation, where layout- and style-driven tasks rely on understanding abstract
design concepts. These intertwined demands make image-to-poster a multi-dimensional process coupling
entity-preserving editing with concept-driven creation under image-prompt control. To address these
challenges, we propose PosterOmni, a generalized artistic poster creation framework that unlocks the
potential of a base edit model for multi-task image-to-poster generation. PosterOmni integrates the
two regimes, namely local editing and global creation, within a single system through an efficient
data-distillation-reward pipeline: (i) constructing multi-scenario image-to-poster datasets covering
six task types across entity-based and concept-based creation; (ii) distilling knowledge between
local and global experts for supervised fine-tuning; and (iii) applying unified PosterOmni Reward
Feedback to jointly align visual entity-preserving and aesthetic preference across all tasks.
Additionally, we establish PosterOmni-Bench, a unified benchmark for evaluating both local editing
and global creation. Extensive experiments show that PosterOmni significantly enhances reference
adherence, global composition quality, and aesthetic harmony, outperforming all open-source
baselines and even surpassing several proprietary systems.

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]

## Source note

- [[sources/3156 - PosterOmni - Generalized Artistic Poster Creation via Task Distillation and Unified Reward Feedback]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Sixiang, Lai, Jianyu, Gao, Jialin, Shi, Hengyu, Liu, Zhongying, Ye, Tian, Luo, Junfeng, Wei, Xiaoming, Zhu, Lei

