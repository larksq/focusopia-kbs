---
doc_type: short
full_text: sources/1694 - SAGE - Scalable Agentic 3D Scene Generation for Embodied AI.md
---

# 1694. SAGE: Scalable Agentic 3D Scene Generation for Embodied AI

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAGE: Scalable Agentic 3D Scene Generation for Embodied AI
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xia_SAGE_Scalable_Agentic_3D_Scene_Generation_for_Embodied_AI_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xia_SAGE_Scalable_Agentic_3D_Scene_Generation_for_Embodied_AI_CVPR_2026_paper.pdf

## Abstract-backed summary

Real-world data collection for embodied agents remains costly and unsafe, calling for scalable,
realistic, and simulator-ready 3D environments. However, existing scene-generation systems often
rely on rule-based or task-specific pipelines, yielding artifacts and physically invalid scenes. We
present SAGE, an agentic framework that, given a user-specified embodied task (e.g., "pick up a bowl
and place it on the table"), understands the intent and automatically generates simulation-ready
environments at scale. The agent couples multiple generators for layout and object composition with
critics that evaluate semantic plausibility, visual realism, and physical stability. Through
iterative reasoning and adaptive tool selection, it self-refines the scenes until meeting user
intent and physical validity. The resulting environments are realistic, diverse, and directly
deployable in modern simulators for policy training. Policies trained purely on this data exhibit
clear scaling trends and generalize to unseen objects and layouts, demonstrating the promise of
simulation-driven scaling for embodied AI. Code, demos, and the SAGE-10k dataset can be found on the
project page: https://research.nvidia.com/labs/dir/sage/.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/embodied-ai|Embodied AI]]

## Source note

- [[sources/1694 - SAGE - Scalable Agentic 3D Scene Generation for Embodied AI]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xia, Hongchi, Li, Xuan, Li, Zhaoshuo, Ma, Qianli, Xu, Jiashu, Liu, Ming-Yu, Cui, Yin, Lin, Tsung-Yi, Ma, Wei-Chiu, Wang, Shenlong, Song, Shuran, Wei, Fangyin

