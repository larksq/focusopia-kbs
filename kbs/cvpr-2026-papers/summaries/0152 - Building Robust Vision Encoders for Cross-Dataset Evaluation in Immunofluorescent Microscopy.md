---
doc_type: short
full_text: sources/0152 - Building Robust Vision Encoders for Cross-Dataset Evaluation in Immunofluorescent Microscopy.md
---

# 0152. Building Robust Vision Encoders for Cross-Dataset Evaluation in Immunofluorescent Microscopy

**Source type:** CVPR 2026 accepted paper
**Paper title:** Building Robust Vision Encoders for Cross-Dataset Evaluation in Immunofluorescent Microscopy
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Marikkar_Building_Robust_Vision_Encoders_for_Cross-Dataset_Evaluation_in_Immunofluorescent_Microscopy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Marikkar_Building_Robust_Vision_Encoders_for_Cross-Dataset_Evaluation_in_Immunofluorescent_Microscopy_CVPR_2026_paper.pdf

## Abstract-backed summary

Immunofluorescence (IF) images reveal detailed information about structures and functions at the
subcellular level. However, unlike RGB images, IF datasets pose challenges for deep learning models
due to their inconsistencies in channel count and configuration, stemming from varying staining
protocols across laboratories and studies. Although existing approaches build channel-adaptive
models for training, they do not perform evaluations across IF datasets with unseen channel
configurations. To address this, we first introduce a biologically informed view of cellular image
channels by grouping them into either context or concept, where we treat the context channels as a
reference for the concept channels in the image. We leverage this view to propose Channel
Conditioned Cell Representations (C3R), a framework that learns representations that transfers well
to both in-distribution (ID) and out-of-distribution (OOD) datasets which contain same and different
channel configurations, respectively. C3R is a two-fold framework comprising a channel-adaptive
encoder architecture and a masked knowledge distillation training strategy, both built around the
context-concept principle. We find that C3R outperforms existing benchmarks on both ID and OOD
tasks, while yielding state-of-the-art results on frozen encoder evaluation on the CHAMMI benchmark.
Our method opens a new pathway for cross-dataset generalization between IF datasets, with no need
for retraining on unseen channel configurations.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]

## Source note

- [[sources/0152 - Building Robust Vision Encoders for Cross-Dataset Evaluation in Immunofluorescent Microscopy]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Marikkar, Umar, Husain, Syed Sameed, Awais, Muhammad, Atito, Sara

