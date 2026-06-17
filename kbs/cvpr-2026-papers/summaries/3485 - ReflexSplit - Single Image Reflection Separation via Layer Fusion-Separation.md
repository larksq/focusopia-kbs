---
doc_type: short
full_text: sources/3485 - ReflexSplit - Single Image Reflection Separation via Layer Fusion-Separation.md
---

# 3485. ReflexSplit: Single Image Reflection Separation via Layer Fusion-Separation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReflexSplit: Single Image Reflection Separation via Layer Fusion-Separation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_ReflexSplit_Single_Image_Reflection_Separation_via_Layer_Fusion-Separation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_ReflexSplit_Single_Image_Reflection_Separation_via_Layer_Fusion-Separation_CVPR_2026_paper.pdf

## Abstract-backed summary

Single Image Reflection Separation (SIRS) disentangles mixed images into transmission and reflection
layers. Existing methods suffer from transmission-reflection confusion under nonlinear mixing,
particularly in deep decoder layers, due to implicit fusion mechanisms and inadequate multi-scale
coordination. We propose ReflexSplit, a dual-stream framework with three key innovations.(1)
Cross-scale Gated Fusion (CrGF) adaptively aggregates semantic priors, texture details, and decoder
context across hierarchical depths, stabilizing gradient flow and maintaining feature consistency.
(2) Layer Fusion-Separation Blocks (LFSB) alternate between fusion for shared structure extraction
and differential separation for layer-specific disentanglement. Inspired by Differential
Transformer, we extend attention cancellation to dual-stream separation via cross-stream
subtraction. (3) Curriculum training progressively strengthens differential separation through
depth-dependent initialization and epoch-wise warmup.Extensive experiments on synthetic and
real-world benchmarks demonstrate state-of-the-art performance with superior perceptual quality and
robust generalization.

## Key concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/layered-image-decomposition|Layered Image Decomposition]]

## Source note

- [[sources/3485 - ReflexSplit - Single Image Reflection Separation via Layer Fusion-Separation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Chia-Ming, Lin, Yu-Fan, Jiang, Jin-Hui, Hsiao, Yu-Jou, Hsu, Chih-Chung, Liu, Yu-Lun

