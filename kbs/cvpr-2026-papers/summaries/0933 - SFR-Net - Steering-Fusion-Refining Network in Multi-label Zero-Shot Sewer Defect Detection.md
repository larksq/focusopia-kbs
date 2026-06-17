---
doc_type: short
full_text: sources/0933 - SFR-Net - Steering-Fusion-Refining Network in Multi-label Zero-Shot Sewer Defect Detection.md
---

# 0933. SFR-Net: Steering-Fusion-Refining Network in Multi-label Zero-Shot Sewer Defect Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** SFR-Net: Steering-Fusion-Refining Network in Multi-label Zero-Shot Sewer Defect Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_SFR-Net_Steering-Fusion-Refining_Network_in_Multi-label_Zero-Shot_Sewer_Defect_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_SFR-Net_Steering-Fusion-Refining_Network_in_Multi-label_Zero-Shot_Sewer_Defect_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Due to the prohibitive cost of data annotation and the inability to obtain sufficient sample data
for all defect categories, municipal sewer pipe defect detection poses significant generalization
challenges for traditional models. Multi-Label Zero-Shot Learning (ML-ZSL) offers a viable solution
to address this challenge. However, existing methods struggle to establish robust and fine-grained
visual-semantic alignment between the complex visual environment inside the pipes and the often
sparse semantic descriptions, leading to a critical issue: Alignment Ambiguity. To mitigate this, we
propose a novel Steering-Fusion-Refining Network (SFR-Net) that follows a three-stage paradigm to
progressively dissolve this ambiguity. This is achieved as the Representation Steering (RS) module
first integrates a parameter-efficient feature steering mechanism to continuously adapt the
representation to the pipe scene; the Multi-Granularity Evidence Fusion (MEF) module subsequently
aggregates unambiguous multi-granularity visual evidence through decoupled global and local paths;
and the Generalized Relational Score Refining (GR) module ultimately learns and transfers relational
logic from seen defects to gain a universal score correction ability, directly refining preliminary
prediction scores and significantly boosting the model's zero-shot generalization and prediction
consistency. Extensive experiments on the public Sewer-ML dataset and our private WZ-Pipe dataset
demonstrate that the proposed SFR-Net achieves state-of-the-art (SOTA) performance in multi-label
zero-shot learning task.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]
- [[concepts/zero-shot-anomaly-detection|Zero-Shot Anomaly Detection]]

## Source note

- [[sources/0933 - SFR-Net - Steering-Fusion-Refining Network in Multi-label Zero-Shot Sewer Defect Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Zhao-Min, Huang, Xinjian, Ge, Yisu, Li, Yu

