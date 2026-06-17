---
doc_type: short
full_text: sources/1324 - FILTR - Extracting Topological Features from Pretrained 3D Models.md
---

# 1324. FILTR: Extracting Topological Features from Pretrained 3D Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** FILTR: Extracting Topological Features from Pretrained 3D Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Martinez_FILTR_Extracting_Topological_Features_from_Pretrained_3D_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Martinez_FILTR_Extracting_Topological_Features_from_Pretrained_3D_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in pretraining 3D point cloud encoders (e.g., Point-BERT, Point-MAE) have produced
powerful models, whose abilities are typically evaluated on geometric or semantic tasks. At the same
time, topological descriptors have been shown to provide informative summaries of a shape's
multiscale structure. In this paper we pose the question whether topological information can be
derived from features produced by 3D encoders. To address this question, we first introduce DONUT, a
synthetic benchmark with controlled topological complexity, and propose FILTR (Filtration
Transformer), a learnable framework to predict persistence diagrams directly from frozen encoders.
FILTR adapts a transformer decoder to treat diagram generation as a set prediction task. Our
analysis on DONUT reveals that existing encoders retain only limited global topological signals, yet
FILTR successfully leverages information produced by these encoders to approximate persistence
diagrams. Our approach enables, for the first time, data-driven extraction of persistence diagrams
from raw point clouds through an efficient learnable feed-forward mechanism.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]

## Source note

- [[sources/1324 - FILTR - Extracting Topological Features from Pretrained 3D Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Martinez, Louis, Ovsjanikov, Maks

