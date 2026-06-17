---
doc_type: short
full_text: sources/1973 - Cell-Type Prototype-Informed Neural Network for Gene Expression Estimation from Pathology Images.md
---

# 1973. Cell-Type Prototype-Informed Neural Network for Gene Expression Estimation from Pathology Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cell-Type Prototype-Informed Neural Network for Gene Expression Estimation from Pathology Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nishimura_Cell-Type_Prototype-Informed_Neural_Network_for_Gene_Expression_Estimation_from_Pathology_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nishimura_Cell-Type_Prototype-Informed_Neural_Network_for_Gene_Expression_Estimation_from_Pathology_CVPR_2026_paper.pdf

## Abstract-backed summary

Estimating slide- and patch-level gene expression profiles from pathology images enables rapid and
low-cost molecular analysis with broad clinical impact. Despite strong results, existing approaches
treat gene expression as a mere slide- or spot-level signal and do not incorporate the fact that the
measured expression arises from the aggregation of underlying cell-level expression. To explicitly
introduce this missing cell-resolved guidance, we propose a Cell-type Prototype-informed Neural
Network (CPNN) that leverages publicly available single-cell RNA-sequencing datasets. Since
single-cell measurements are noisy and not paired with histology images, we first estimate cell-type
prototypes--mean expression profiles that capture stable gene-gene co-variation patterns. CPNN then
learns cell-type compositional weights directly from images and models the relationship between
prototypes and observed bulk or spatial expression, providing a biologically grounded and
structurally regularized prediction framework. We evaluate CPNN on three slide-level datasets and
three patch-level spatial transcriptomics datasets. Across all settings, CPNN achieves the highest
performance in terms of Spearman correlation. Moreover, by visualizing the inferred compositional
weights, our framework provides interpretable insights into which cell types drive the predicted
expression.Code is publicly available at https://github.com/naivete5656/CPNN.

## Key concepts

- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/spatial-transcriptomics|Spatial Transcriptomics]]
- [[concepts/talking-head-synthesis|Talking Head Synthesis]]

## Source note

- [[sources/1973 - Cell-Type Prototype-Informed Neural Network for Gene Expression Estimation from Pathology Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nishimura, Kazuya, Bise, Ryoma, Matsuo, Shinnosuke, Hirose, Haruka, Kojima, Yasuhiro

