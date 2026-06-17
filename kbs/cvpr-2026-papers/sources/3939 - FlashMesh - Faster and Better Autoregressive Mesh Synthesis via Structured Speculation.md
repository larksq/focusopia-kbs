---
doc_type: source
venue: CVPR 2026
paper_index: 3939
---

# 3939. FlashMesh: Faster and Better Autoregressive Mesh Synthesis via Structured Speculation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shen_FlashMesh_Faster_and_Better_Autoregressive_Mesh_Synthesis_via_Structured_Speculation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shen_FlashMesh_Faster_and_Better_Autoregressive_Mesh_Synthesis_via_Structured_Speculation_CVPR_2026_paper.pdf
- Authors: Shen, Tingrui, Zhang, Yiheng, Tang, Chen, Ping, Chuan, Zhao, Zixing, Wan, Le, Wang, Yuwang, Wang, Ronggang, He, Shengfeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/3939 - FlashMesh - Faster and Better Autoregressive Mesh Synthesis via Structured Speculation]]

## Concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]

## Abstract

Autoregressive models can generate high-quality 3D meshes by sequentially producing vertices and
faces, but their token-by-token decoding results in slow inference, limiting practical use in
interactive and large-scale applications.We present FlashMesh, a fast and high-fidelity mesh
generation framework that rethinks autoregressive decoding through a predict-correct-verify
paradigm. The key insight is that mesh tokens exhibit strong structural and geometric correlations
that enable confident multi-token speculation. FlashMesh leverages this by introducing a speculative
decoding scheme tailored to the commonly used hourglass transformer architecture, enabling parallel
prediction across face, point, and coordinate levels.Extensive experiments show that FlashMesh
achieves up to a 2xspeedup over standard autoregressive models while also improving generation
fidelity. Our results demonstrate that structural priors in mesh data can be systematically
harnessed to accelerate and enhance autoregressive generation.

