---
doc_type: source
venue: CVPR 2026
paper_index: 2900
---

# 2900. SToRe3D: Sparse Token Relevance in ViTs for Efficient Multi-View 3D Object Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Papais_SToRe3D_Sparse_Token_Relevance_in_ViTs_for_Efficient_Multi-View_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Papais_SToRe3D_Sparse_Token_Relevance_in_ViTs_for_Efficient_Multi-View_3D_CVPR_2026_paper.pdf
- Authors: Papais, Sandro, Feng, Lezhou, Cossette, Charles, Ge, Lingting
- Local PDF: not downloaded

## Linked summary

- [[summaries/2900 - SToRe3D - Sparse Token Relevance in ViTs for Efficient Multi-View 3D Object Detection]]

## Concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/object-detection|Object Detection]]

## Abstract

Vision Transformers (ViTs) enable strong multi-view 3D detection but are limited by high inference
latency from dense token and query processing across multiple views and large 3D regions. Existing
sparsity methods, designed mainly for 2D vision, prune or merge image tokens but do not extend to
full-model sparsity or address 3D object queries. We introduce SToRe3D, a relevance-aligned sparsity
framework that jointly selects 2D image tokens and 3D object queries while storing filtered features
for reactivation. Mutual 2D-3D relevance heads allocate compute to driving-critical content and
preserve other embeddings. Evaluated on nuScenes and our new nuScenes-Relevance benchmark, SToRe3D
achieves up to 3x faster inference with marginal accuracy loss, establishing real-time large-scale
ViT-based 3D detection while maintaining accuracy on planning-critical agents.

