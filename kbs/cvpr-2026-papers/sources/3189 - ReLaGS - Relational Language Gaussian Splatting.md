---
doc_type: source
venue: CVPR 2026
paper_index: 3189
---

# 3189. ReLaGS: Relational Language Gaussian Splatting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_ReLaGS_Relational_Language_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_ReLaGS_Relational_Language_Gaussian_Splatting_CVPR_2026_paper.pdf
- Authors: Xie, Yaxu, Arafa, Abdalla, Javanmardi, Alireza, Millerdurai, Christen, Hu, Jia Cheng, Wang, Shaoxiang, Pagani, Alain, Stricker, Didier
- Local PDF: not downloaded

## Linked summary

- [[summaries/3189 - ReLaGS - Relational Language Gaussian Splatting]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Abstract

Achieving unified 3D perception and reasoning across tasks such as segmentation, retrieval, and
relation understanding remains challenging, as existing methods are either object-centric or rely on
costly training for inter-object reasoning. We present a novel framework that constructs a
hierarchical language-distilled Gaussian scene and its 3D semantic scene graph without
scene-specific training. A Gaussian pruning mechanism refines scene geometry, while a robust
multi-view language alignment strategy aggregates noisy 2D features into accurate 3D object
embeddings. On top of this hierarchy, we build an open-vocabulary 3D scene graph with Vision
Language-derived annotations and Graph Neural Network-based relational reasoning. Our approach
enables efficient and scalable open-vocabulary 3D reasoning by jointly modeling hierarchical
semantics and inter/intra-object relationships, validated across tasks including open-vocabulary
segmentation, scene graph generation, and relation-guided retrieval. Project page:
https://dfki-av.github.io/ReLaGS/

