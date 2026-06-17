---
doc_type: source
venue: CVPR 2026
paper_index: 1906
---

# 1906. Cross-Slice Knowledge Transfer via Masked Multi-Modal Heterogeneous Graph Contrastive Learning for Spatial Gene Expression Inference

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Cross-Slice_Knowledge_Transfer_via_Masked_Multi-Modal_Heterogeneous_Graph_Contrastive_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Cross-Slice_Knowledge_Transfer_via_Masked_Multi-Modal_Heterogeneous_Graph_Contrastive_Learning_CVPR_2026_paper.pdf
- Authors: Shi, Zhiceng, Wang, Changmiao, Wan, Jun, Min, Wenwen
- Local PDF: not downloaded

## Linked summary

- [[summaries/1906 - Cross-Slice Knowledge Transfer via Masked Multi-Modal Heterogeneous Graph Contrastive Learning for Spatial Gene Expression Inference]]

## Concepts

- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/spatial-transcriptomics|Spatial Transcriptomics]]
- [[concepts/talking-head-synthesis|Talking Head Synthesis]]

## Abstract

While spatial transcriptomics (ST) has advanced our understanding of gene expression in tissue
context, its high experimental cost limits its large-scale application. Predicting ST from pathology
images is a promising, cost-effective alternative, but existing methods struggle to capture complex
cross-slide spatial relationships. To address the challenge, we propose SpaHGC, a multi-modal
heterogeneous graph-based model that captures both intra-slice and inter-slice spot-spot
relationships from histology images. It integrates local spatial context within the target slide and
cross-slide similarities computed from image embeddings extracted by a pathology foundation model.
These embeddings enable inter-slice knowledge transfer, and SpaHGC further incorporates Masked Graph
Contrastive Learning to enhance feature representation and transfer spatial gene expression
knowledge from reference to target slides, enabling it to model complex spatial dependencies and
significantly improve prediction accuracy.We conducted comprehensive benchmarking on seven matched
histology-ST datasets from different platforms, tissues, and cancer subtypes. The results
demonstrate that SpaHGC significantly outperforms the existing nine state-of-the-art methods across
all evaluation metrics. Additionally, the predictions are significantly enriched in multiple
cancer-related pathways, thereby highlighting its strong biological relevance and application
potential. Code and data are available at https://github.com/wenwenmin/SpaHGC.

