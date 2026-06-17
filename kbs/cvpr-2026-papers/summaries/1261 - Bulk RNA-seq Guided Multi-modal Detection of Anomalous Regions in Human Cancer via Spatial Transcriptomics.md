---
doc_type: short
full_text: sources/1261 - Bulk RNA-seq Guided Multi-modal Detection of Anomalous Regions in Human Cancer via Spatial Transcriptomics.md
---

# 1261. Bulk RNA-seq Guided Multi-modal Detection of Anomalous Regions in Human Cancer via Spatial Transcriptomics

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bulk RNA-seq Guided Multi-modal Detection of Anomalous Regions in Human Cancer via Spatial Transcriptomics
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Bulk_RNA-seq_Guided_Multi-modal_Detection_of_Anomalous_Regions_in_Human_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Bulk_RNA-seq_Guided_Multi-modal_Detection_of_Anomalous_Regions_in_Human_CVPR_2026_paper.pdf

## Abstract-backed summary

Spatial transcriptomics (ST) has emerged as a revolutionary approach in the field of tissue analysis
that can offer spatial resolved molecular insights for the identification of anomalous regions (AR)
on human cancers. Current ST-based methods for detecting AR focus narrowly on the molecular features
of local tissue spots, overlooking the matched bulk RNA-seq data that contains crucial diagnostic
information. This oversight limits their effectiveness in identifying subtle or heterogeneous
tumors, where accurate detection depends on broader genetic context. Besides the genomic signatures,
the pathological images can also provide rich visual information to reflect the morphology of AR. To
utilize the patient-level diagnostic knowledge and harness complementary information from both
histology images and ST, we develop a Bulk RNA-seq Guided Multi-modal Anomalous Regions Detection
method (BRGMAR) for the identification of AR from human tissues. Specifically, to effectively model
the dependencies in ST, we introduce a Dynamic Multi-Relational Graph Learning (DMRGL) module to
adaptively capture complex relationships in ST, including both spatial proximity and gene expression
similarity. Then, we design an Optimal Transportation-based Gene Module Alignment (OTGMA) approach
to align ST data with patient-level bulk RNA-seq data by matching the compositional and functional
similarities of their corresponding gene modules. Finally, we combine the learned genomic features
with pathological image representations for accurate AR detection. We evaluate our method on three
public available ST datasets for the purpose of identifying cancerous regions from normal tissues,
and the experimental results demonstrate the advantage of our method in comparison with the existing
studies.

## Key concepts

- [[concepts/spatial-transcriptomics|Spatial Transcriptomics]]

## Source note

- [[sources/1261 - Bulk RNA-seq Guided Multi-modal Detection of Anomalous Regions in Human Cancer via Spatial Transcriptomics]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Hang, Yang, Ruocheng, You, Wenjie, Huang, Zhilin, Zhang, Daoqiang, Shao, Wei

