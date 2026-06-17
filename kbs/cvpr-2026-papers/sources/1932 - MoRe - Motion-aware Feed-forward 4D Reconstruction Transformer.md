---
doc_type: source
venue: CVPR 2026
paper_index: 1932
---

# 1932. MoRe: Motion-aware Feed-forward 4D Reconstruction Transformer

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fang_MoRe_Motion-aware_Feed-forward_4D_Reconstruction_Transformer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fang_MoRe_Motion-aware_Feed-forward_4D_Reconstruction_Transformer_CVPR_2026_paper.pdf
- Authors: Fang, Juntong, Chen, Zequn, Zhang, Weiqi, Di, Donglin, Zhang, Xuancheng, Yang, Chengmin, Liu, Yu-Shen
- Local PDF: not downloaded

## Linked summary

- [[summaries/1932 - MoRe - Motion-aware Feed-forward 4D Reconstruction Transformer]]

## Concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Abstract

Reconstructing dynamic 4D scenes remains challenging due to the presence of moving objects that
corrupt camera pose estimation. Existing optimization methods alleviate this issue with additional
supervision, but they are mostly computationally expensive and impractical in real-time
applications. To address these limitations, we propose MoRe, a feedforward 4D reconstruction network
that efficiently recovers dynamic 3D scenes from monocular videos. Built upon a strong static
reconstruction backbone, MoRe employs an attention-forcing strategy to disentangle dynamic motion
from static structure. To further enhance robustness, we fine-tune the model on large-scale, diverse
datasets encompassing both dynamic and static scenes. Moreover, our grouped causal attention
captures temporal dependencies and adapts to varying token lengths across frames, ensuring
temporally coherent geometry reconstruction. Extensive experiments on multiple benchmarks
demonstrate that MoRe achieves high-quality dynamic reconstructions with exceptional efficiency.

