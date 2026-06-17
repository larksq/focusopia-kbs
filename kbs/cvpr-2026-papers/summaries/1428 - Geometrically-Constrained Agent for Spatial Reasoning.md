---
doc_type: short
full_text: sources/1428 - Geometrically-Constrained Agent for Spatial Reasoning.md
---

# 1428. Geometrically-Constrained Agent for Spatial Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Geometrically-Constrained Agent for Spatial Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Geometrically-Constrained_Agent_for_Spatial_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Geometrically-Constrained_Agent_for_Spatial_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision Language Models (VLMs) exhibit a fundamental semantic-to-geometric gap in spatial reasoning:
they excel at qualitative semantic inference but their reasoning operates within a lossy semantic
space, misaligned with high-fidelity geometry. Current paradigms fail to bridge this gap.
Training-based methods suffer from an "oracle paradox," learning flawed spatial logic from imperfect
oracles. Tool-integrated methods constrain the final computation but critically leave the VLM's
planning process unconstrained, resulting in geometrically flawed plans. In this work, we propose
Geometrically-Constrained Agent (GCA), a training-free agentic paradigm that resolves this gap by
introducing a formal task constraint. Specifically, we strategically decouples the VLM's role into
two stages. First, acting as a semantic analyst, the VLM translates the user's ambiguous query into
the formal, verifiable task constraint, which defines the reference frame and objective. Second,
acting as a task solver, the VLM generates and executes tool calls strictly within the deterministic
bounds defined by the constraint. This geometrically-constrained strategy successfully resolve the
semantic-to-geometric gap, yielding a robust and verifiable reasoning pathway for complex spatial
tasks. Comprehensive experiments demonstrate that GCA achieves SOTA performance on multiple spatial
reasoning benchmarks, surpassing existing training-based and tool-integrated methods by 27%.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1428 - Geometrically-Constrained Agent for Spatial Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Zeren, Lu, Xiaoya, Zheng, Zhijie, Li, Pengrui, He, Lehan, Zhou, Yijin, Shao, Jing, Zhuang, Bohan, Sheng, Lu

