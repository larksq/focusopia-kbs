---
doc_type: short
full_text: sources/0724 - PP-Brep - Few-Shot B-rep Classification with Hybrid Graph Representation.md
---

# 0724. PP-Brep: Few-Shot B-rep Classification with Hybrid Graph Representation

**Source type:** CVPR 2026 accepted paper
**Paper title:** PP-Brep: Few-Shot B-rep Classification with Hybrid Graph Representation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hao_PP-Brep_Few-Shot_B-rep_Classification_with_Hybrid_Graph_Representation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hao_PP-Brep_Few-Shot_B-rep_Classification_with_Hybrid_Graph_Representation_CVPR_2026_paper.pdf

## Abstract-backed summary

In industrial settings, classification of 3D CAD models are critical for efficient manufacturing.
However, the limited availability of annotated CAD models presents an obstacle to achieving rapid
adaptation in few-shot part classification scenarios. In this paper, we propose a hybrid graph
representation and a pre-training and graph prompt framework for B-rep few-shot classification.
Specifically, hybrid graph representation captures comprehensive and multi-level structural
information of B-rep models by constructing local topology graph, global parallel graph and regional
association hypergraph. A hierarchical graph network then fuses component-level structures with
topological details in the hybrid graph. Reinforcement-augmented contrastive pre-training produces
robust universal representations while in-place perturbation reduces training time. Structure-aware
graph prompts finally produce node-specific cues, enabling few-shot B-rep part classification
without heavy fine-tuning. Experiments on the TraceParts-11and FabWave-31 datasets show that our
method outperforms existing general-purpose approaches. This work provides an efficient and
state-of-the-art solution for few-shot B-rep part classification.

## Key concepts

- [[concepts/cad-modeling|CAD Modeling]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]

## Source note

- [[sources/0724 - PP-Brep - Few-Shot B-rep Classification with Hybrid Graph Representation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hao, Jiacheng, Liu, Chunying, Guo, Hao, Wang, Ruohan, Gan, Hongping, Shi, Yilei

