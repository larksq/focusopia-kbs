---
doc_type: short
full_text: sources/0205 - GraPHFormer - A Multimodal Graph Persistent Homology Transformer for the Analysis of Neuroscience Morphologies.md
---

# 0205. GraPHFormer: A Multimodal Graph Persistent Homology Transformer for the Analysis of Neuroscience Morphologies

**Source type:** CVPR 2026 accepted paper
**Paper title:** GraPHFormer: A Multimodal Graph Persistent Homology Transformer for the Analysis of Neuroscience Morphologies
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shah_GraPHFormer_A_Multimodal_Graph_Persistent_Homology_Transformer_for_the_Analysis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shah_GraPHFormer_A_Multimodal_Graph_Persistent_Homology_Transformer_for_the_Analysis_CVPR_2026_paper.pdf

## Abstract-backed summary

Neuronal morphology encodes critical information about circuit function, development, and disease,
yet current methods analyze topology or graph structure in isolation. We introduce GraPHFormer, a
multimodal architecture that unifies these complementary views through CLIP-style contrastive
learning. Our vision branch processes a novel three-channel persistence image encoding unweighted,
persistence-weighted, and radius-weighted topological densities via DINOv2-ViT-S. In parallel, a
TreeLSTM encoder captures geometric and radial attributes from skeleton graphs. Both project to a
shared embedding space trained with symmetric InfoNCE loss, augmented by persistence-space
transformations that preserve topological semantics. Evaluated on six benchmarks (BIL-6, ACT-4,
JML-4, N7, M1-Cell, M1-REG) spanning self-supervised and supervised settings, GraPHFormer achieves
state-of-the-art performance on five benchmarks, significantly outperforming topology-only,
graph-only, and morphometrics baselines. We demonstrate practical utility by discriminating glial
morphologies across cortical regions and species, and detecting signatures of developmental and
degenerative processes. Code: https://github.com/Uzshah/GraPHFormer

## Key concepts

- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0205 - GraPHFormer - A Multimodal Graph Persistent Homology Transformer for the Analysis of Neuroscience Morphologies]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shah, Uzair, Agus, Marco, Gamal, Mahmoud, Alzubaidi, Mahmood, Cali, Corrado, Magistretti, Pierre J., Bouzerdoum, Abdesselam, Househ, Mowafa

