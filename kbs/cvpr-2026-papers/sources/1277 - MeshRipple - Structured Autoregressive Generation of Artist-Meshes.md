---
doc_type: source
venue: CVPR 2026
paper_index: 1277
---

# 1277. MeshRipple: Structured Autoregressive Generation of Artist-Meshes

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_MeshRipple_Structured_Autoregressive_Generation_of_Artist-Meshes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_MeshRipple_Structured_Autoregressive_Generation_of_Artist-Meshes_CVPR_2026_paper.pdf
- Authors: Lin, Junkai, Long, Hang, Guo, Huipeng, Zhang, Jielei, Yang, Jiayi, Guo, Tianle, Yang, Yang, Li, Jianwen, ZHANG, Wenxiao, Nießner, Matthias, Yang, Wei
- Local PDF: not downloaded

## Linked summary

- [[summaries/1277 - MeshRipple - Structured Autoregressive Generation of Artist-Meshes]]

## Concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Meshes serve as a primary representation for 3D assets. Autoregressive mesh generators serialize
faces into sequences and train on truncated segments with sliding-window inference to cope with
memory limits. However, this mismatch breaks long-range geometric dependencies, producing holes and
fragmented components. To address this critical limitation, we introduce MeshRipple, which expands a
mesh outward from an active generation frontier, akin to a ripple on a surface. MeshRipple rests on
three key innovations: a frontier-aware BFS tokenization that aligns the generation order with
surface topology; an expansive prediction strategy that maintains coherent, connected surface
growth; and a sparse-attention global memory that provides an effectively unbounded receptive field
to resolve long-range topological dependencies. This integrated design enables MeshRipple to
generate meshes with high surface fidelity and topological completeness, outperforming strong recent
baselines.

