---
doc_type: short
full_text: sources/2458 - EffectErase - Joint Video Object Removal and Insertion for High-Quality Effect Erasing.md
---

# 2458. EffectErase: Joint Video Object Removal and Insertion for High-Quality Effect Erasing

**Source type:** CVPR 2026 accepted paper
**Paper title:** EffectErase: Joint Video Object Removal and Insertion for High-Quality Effect Erasing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fu_EffectErase_Joint_Video_Object_Removal_and_Insertion_for_High-Quality_Effect_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fu_EffectErase_Joint_Video_Object_Removal_and_Insertion_for_High-Quality_Effect_CVPR_2026_paper.pdf

## Abstract-backed summary

Video object removal aims to eliminate dynamic target objects and their visual effects, such as
deformation, shadows, and reflections, while restoring seamless backgrounds. Recent diffusion-based
video inpainting and object removal methods can remove the objects but often struggle to erase these
effects and to synthesize coherent backgrounds. Beyond method limitations, progress is further
hampered by the lack of a comprehensive dataset that systematically captures common object effects
across varied environments for training and evaluation. To address this, we introduce **VOR**
(**V**ideo **O**bject **R**emoval), a large-scale dataset that provides diverse paired videos, each
consisting of one video where the target object is present with its effects and a counterpart where
the object and effects are absent, with corresponding object masks. VOR contains 60k high-quality
video pairs from captured and synthetic sources, covers five effects types, and spans a wide range
of object categories as well as complex, dynamic multi-object scenes. Building on VOR, we propose
***EffectErase***, an effect-aware video object removal method that treats video object insertion as
the inverse auxiliary task within a reciprocal learning scheme. The model includes task-aware region
guidance that focuses learning on affected areas and enables flexible task switching. Then, an
insertion-removal consistency objective that encourages complementary behaviors and shared
localization of effect regions and structural cues. Trained on VOR, EffectErase achieves superior
performance in extensive experiments, delivering high-quality video object effect erasing across
diverse scenarios.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/2458 - EffectErase - Joint Video Object Removal and Insertion for High-Quality Effect Erasing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fu, Yang, Zheng, Yike, Dai, Ziyun, Ding, Henghui

