---
doc_type: short
full_text: sources/3651 - ChArtist - Generating Pictorial Charts with Unified Spatial and Subject Control.md
---

# 3651. ChArtist: Generating Pictorial Charts with Unified Spatial and Subject Control

**Source type:** CVPR 2026 accepted paper
**Paper title:** ChArtist: Generating Pictorial Charts with Unified Spatial and Subject Control
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiao_ChArtist_Generating_Pictorial_Charts_with_Unified_Spatial_and_Subject_Control_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiao_ChArtist_Generating_Pictorial_Charts_with_Unified_Spatial_and_Subject_Control_CVPR_2026_paper.pdf

## Abstract-backed summary

A pictorial chart is an effective medium for visual storytelling, seamlessly integrating visual
elements with data charts. However, creating such images is challenging because the flexibility of
visual elements often conflicts with the rigidity of chart structures. This process thus requires a
creative deformation that maintains both data faithfulness and visual aesthetics. Current methods
that extract dense structural cues from natural images (e.g., edge or depth maps) are ill-suited as
conditioning signals for pictorial chart generation. We present ChArtist, a domain-specific method
for generating pictorial charts automatically, offering two distinct types of control: 1) spatial
control that aligns well with the chart structure, and 2) subject-driven control that respects the
visual characteristics of a reference image. To achieve this, we introduce a skeleton-based spatial
control representation. This representation encodes only the data-encoding information of the chart,
allowing for the easy incorporation of reference visuals without a rigid outline constraint. We
implement our method based on the Diffusion Transformer (DiT) and leverage an adaptive position
encoding mechanism to manage these two controls. We further introduce Spatially Gated Attention to
modulate the interaction between spatial control and subject control. To support the fine-tuning of
pre-trained models for this task, we created a large-scale dataset of 30,000 triplets (skeleton,
reference image, pictorial chart). We also propose a unified data accuracy metric to evaluate the
data faithfulness of the generated charts. We believe this work demonstrates that current generative
models can achieve data-driven visual storytelling by moving beyond general-purpose conditions to
task-specific representations. The code and dataset will be released. Project page:
https://chartist-ai.github.io/.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]

## Source note

- [[sources/3651 - ChArtist - Generating Pictorial Charts with Unified Spatial and Subject Control]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiao, Shishi, Zhou, Tongyu, Laidlaw, David H., Chan, Gromit Yeuk-Yin

