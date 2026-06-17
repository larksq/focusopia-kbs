---
doc_type: source
venue: CVPR 2026
paper_index: 595
---

# 0595. LRHDR: Learning Representation-enhanced HDR Video Reconstruction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liao_LRHDR_Learning_Representation-enhanced_HDR_Video_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liao_LRHDR_Learning_Representation-enhanced_HDR_Video_Reconstruction_CVPR_2026_paper.pdf
- Authors: Liao, Chenzhuo, Chen, Xin, Li, Bingchen, Meng, Yu, Yue, Tao, Hu, Xuemei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0595 - LRHDR - Learning Representation-enhanced HDR Video Reconstruction]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/hdr-imaging|HDR Imaging]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Abstract

Reconstructing High Dynamic Range (HDR) video from alternately exposed Low Dynamic Range (LDR)
frames is challenged by large motion, exposure-induced photometric inconsistency, and information
loss in saturated or under-exposed regions. Prior HDR video pipelines typically follow an
alignment-reconstruction paradigm, which is limited by the precision of alignment and the
performance of the fusion module. We propose a new reconstruction framework called Learning
Representation-enhanced HDR Video Reconstruction (LRHDR), which is built around two novel
components: an Amalgamated Cross-exposure Consistent Representation (ACCR) network and an Adaptive
Pixel-wise Sparse Weighted Fusion (APSWF). The ACCR includes an Exposure-aware Interleaved Context
(EIC) encoder and a Representation Mapper (RM). The EIC couples a large-field path with a
high-fidelity sub-pixel path and an exposure gate to produce exposure-aware features. The RM avoids
explicit cross-exposure alignment by mapping features from different exposures into a unified
representation via per-pixel, per-channel linear modulation and decoding into the calibrated linear
HDR domain. The APSWF treats fusion as pixel-wise candidate selection, producing sparse weighted
masks to form a normalized fusion in the linear HDR domain, thereby suppressing artifacts. Extensive
experiments on standard benchmarks demonstrate that our LRHDR outperforms previous methods.

