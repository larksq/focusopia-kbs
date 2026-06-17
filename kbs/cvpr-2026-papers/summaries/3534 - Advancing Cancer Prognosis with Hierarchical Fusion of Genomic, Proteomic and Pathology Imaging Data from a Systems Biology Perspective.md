---
doc_type: short
full_text: sources/3534 - Advancing Cancer Prognosis with Hierarchical Fusion of Genomic, Proteomic and Pathology Imaging Data from a Systems Biology Perspective.md
---

# 3534. Advancing Cancer Prognosis with Hierarchical Fusion of Genomic, Proteomic and Pathology Imaging Data from a Systems Biology Perspective

**Source type:** CVPR 2026 accepted paper
**Paper title:** Advancing Cancer Prognosis with Hierarchical Fusion of Genomic, Proteomic and Pathology Imaging Data from a Systems Biology Perspective
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Advancing_Cancer_Prognosis_with_Hierarchical_Fusion_of_Genomic_Proteomic_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Advancing_Cancer_Prognosis_with_Hierarchical_Fusion_of_Genomic_Proteomic_and_CVPR_2026_paper.pdf

## Abstract-backed summary

To enhance the precision of cancer prognosis, recent research has increasingly focused on multimodal
survival methods by integrating genomic data and histology images. However, current approaches
overlook the fact that the proteome serves as an intermediate layer bridging genomic alterations and
histopathological features while providing complementary biological information essential for
survival prediction. This biological reality exposes another architectural limitation: existing
integrative analysis studies fuse these heterogeneous data sources in a flat manner that fails to
capture their inherent biological hierarchy. To address these limitations, we propose HFGPI, a
hierarchical fusion framework that models the biological progression from genes to proteins to
histology images from a systems biology perspective. Specifically, we introduce Molecular Tokenizer,
a molecular encoding strategy that integrates identity embeddings with expression profiles to
construct biologically informed representations for genes and proteins. We then develop
Gene-Regulated Protein Fusion (GRPF), which employs graph-aware cross-attention with
structure-preserving alignment to explicitly model gene-protein regulatory relationships and
generate gene-regulated protein representations. Additionally, we propose Protein-Guided Hypergraph
Learning (PGHL), which establishes associations between proteins and image patches, leveraging
hypergraph convolution to capture higher-order protein-morphology relationships. The final features
are progressively fused across hierarchical layers to achieve precise survival outcome prediction.
Extensive experiments on five benchmark datasets demonstrate the superiority of HFGPI over
state-of-the-art methods.

## Key concepts

- [[concepts/medical-imaging|Medical Imaging]]

## Source note

- [[sources/3534 - Advancing Cancer Prognosis with Hierarchical Fusion of Genomic, Proteomic and Pathology Imaging Data from a Systems Biology Perspective]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Junjie, Xue, Bao, Wang, Meiling, Shao, Wei, Zhang, Daoqiang

