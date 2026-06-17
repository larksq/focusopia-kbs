---
doc_type: short
full_text: sources/1069 - UZ3DVG - Unaided Zero-Shot 3D Visual Grounding with Generated Language Conditions.md
---

# 1069. UZ3DVG: Unaided Zero-Shot 3D Visual Grounding with Generated Language Conditions

**Source type:** CVPR 2026 accepted paper
**Paper title:** UZ3DVG: Unaided Zero-Shot 3D Visual Grounding with Generated Language Conditions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_UZ3DVG_Unaided_Zero-Shot_3D_Visual_Grounding_with_Generated_Language_Conditions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_UZ3DVG_Unaided_Zero-Shot_3D_Visual_Grounding_with_Generated_Language_Conditions_CVPR_2026_paper.pdf

## Abstract-backed summary

Zero-Shot 3D Visual Grounding (Zero-Shot 3DVG) aims to localize target objects in 3D scenes from
natural language descriptions without relying on instance-wise description annotations. Existing
methods rely on extra 2D images during inference and/or require multi-turn interactions with large
language models (LLMs) or vision-language models (VLMs), which increase latency, computational cost,
and deployment complexity. To overcome these limitations, we propose Unaided Zero-shot 3D Visual
Grounding with generated language conditions (UZ3DVG), which is fed with 3D point clouds and textual
descriptions only during inference and does not depend on external models. This is a new training
paradigm: a VLM is employed solely to produce object-wise descriptions (pseudo labels) and reasoning
chains for training a lightweight 3DVG model with robust spatial reasoning. Specifically, the
introduced Open-Vocabulary Multi-Source Spatial Annotation and Reasoning Chain Generator processes
RGB-D images or 3D-projected 2D images from open-world scenes to generate spatial pseudo-labels and
reasoning chains for training. Then, we propose Reasoning Chain Distillation, which transfers
reasoning knowledge extracted by a large teacher network to a lightweight student network. To
represent both global and local geometric relationships, the Geometry-Aware Spatial Modeling (GeoSM)
module is introduced to align textual reasoning with 3D spatial structures. Experiments show that
UZ3DVG achieves SOTA zero-shot performance on ScanRefer and NR3D, with inference speeds up to 7.69
\mathrm FPS , approximately 38 times faster than SOTA methods. The code is available at
https://github.com/tanwb/UZ3DVG.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/1069 - UZ3DVG - Unaided Zero-Shot 3D Visual Grounding with Generated Language Conditions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Wenbin, Lin, Jiawen, Xie, Yuan, Zhang, Yachao, Qu, Yanyun

