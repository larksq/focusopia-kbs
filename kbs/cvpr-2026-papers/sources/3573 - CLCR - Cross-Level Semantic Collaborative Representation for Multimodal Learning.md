---
doc_type: source
venue: CVPR 2026
paper_index: 3573
---

# 3573. CLCR: Cross-Level Semantic Collaborative Representation for Multimodal Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Meng_CLCR_Cross-Level_Semantic_Collaborative_Representation_for_Multimodal_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Meng_CLCR_Cross-Level_Semantic_Collaborative_Representation_for_Multimodal_Learning_CVPR_2026_paper.pdf
- Authors: Meng, Chunlei, Huang, Guanhong, Fu, Rong, Jian, Runmin, Gan, Zhongxue, Ouyang, Chun
- Local PDF: not downloaded

## Linked summary

- [[summaries/3573 - CLCR - Cross-Level Semantic Collaborative Representation for Multimodal Learning]]

## Concepts

- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Multimodal learning aims to capture both shared and private information from multiple modalities.
However, existing methods that project all modalities into a single latent space for fusion often
overlook the asynchronous, multi-level semantic structure of multimodal data. This oversight induces
semantic misalignment and error propagation, thereby degrading representation quality. Hence, we
propose Cross-Level Collaborative Representation (CLCR), which explicitly organizes each modality's
features into a three-level semantic hierarchy and specifies level-wise constraints for cross-modal
interactions. First, a semantic hierarchy encoder aligns shallow, mid, and deep features across
modalities, establishing a common basis for interaction. And then, at each level, an Intra-Level
Co-Exchange Domain (IntraCED) factorizes features into shared and private subspaces and restricts
cross-modal attention to the shared subspace via a learnable token budget. This design ensures that
only shared semantics are exchanged and prevents leakage from private channels. To integrate
information across levels, the Inter-Level Co-Aggregation Domain (InterCAD) synchronizes semantic
scales using learned anchors, selectively fuses the shared representations, and gates private cues
to form a compact task representation. We further introduce regularization terms to enforce
separation of shared and private features and to minimize cross-level interference. Experiments on
six benchmarks spanning emotion recognition, event localization, sentiment analysis, and action
recognition show that CLCR achieves strong performance and generalizes well across tasks.

