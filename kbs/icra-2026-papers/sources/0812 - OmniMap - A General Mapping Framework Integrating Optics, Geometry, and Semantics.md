---
doc_type: source
venue: ICRA 2026
paper_index: 812
---

# 0812. OmniMap: A General Mapping Framework Integrating Optics, Geometry, and Semantics

## Provenance

- arXiv: http://arxiv.org/abs/2509.07500v1
- PDF: https://arxiv.org/pdf/2509.07500v1
- Authors: Yinan Deng, Yufeng Yue, Jianyu Dou, Jingyu Zhao, Jiahui Wang, Yujie Tang, Yi Yang, Mengyin Fu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0812 - OmniMap - A General Mapping Framework Integrating Optics, Geometry, and Semantics]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/simultaneous-localization-mapping|Simultaneous Localization Mapping]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Abstract

Robotic systems demand accurate and comprehensive 3D environment perception, requiring simultaneous
capture of photo-realistic appearance (optical), precise layout shape (geometric), and
open-vocabulary scene understanding (semantic). Existing methods typically achieve only partial
fulfillment of these requirements while exhibiting optical blurring, geometric irregularities, and
semantic ambiguities. To address these challenges, we propose OmniMap. Overall, OmniMap represents
the first online mapping framework that simultaneously captures optical, geometric, and semantic
scene attributes while maintaining real-time performance and model compactness. At the architectural
level, OmniMap employs a tightly coupled 3DGS-Voxel hybrid representation that combines fine-grained
modeling with structural stability. At the implementation level, OmniMap identifies key challenges
across different modalities and introduces several innovations: adaptive camera modeling for motion
blur and exposure compensation, hybrid incremental representation with normal constraints, and
probabilistic fusion for robust instance-level understanding. Extensive experiments show OmniMap's
superior performance in rendering fidelity, geometric accuracy, and zero-shot semantic segmentation
compared to state-of-the-art methods across diverse scenes. The framework's versatility is further
evidenced through a variety of downstream applications, including multi-domain scene Q&A,
interactive editing, perception-guided manipulation, and map-assisted navigation.

