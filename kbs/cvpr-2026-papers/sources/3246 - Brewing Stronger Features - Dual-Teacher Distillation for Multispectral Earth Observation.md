---
doc_type: source
venue: CVPR 2026
paper_index: 3246
---

# 3246. Brewing Stronger Features: Dual-Teacher Distillation for Multispectral Earth Observation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wolf_Brewing_Stronger_Features_Dual-Teacher_Distillation_for_Multispectral_Earth_Observation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wolf_Brewing_Stronger_Features_Dual-Teacher_Distillation_for_Multispectral_Earth_Observation_CVPR_2026_paper.pdf
- Authors: Wolf, Filip, Rolih, Blaž, Zajc, Luka Čehovin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3246 - Brewing Stronger Features - Dual-Teacher Distillation for Multispectral Earth Observation]]

## Concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

Foundation models are transforming Earth Observation (EO), yet the diversity of EO sensors and
modalities makes a single universal model unrealistic. Multiple specialized EO foundation models
(EOFMs) will likely coexist, making efficient knowledge transfer across modalities essential. Most
existing EO pretraining relies on masked image modeling, which emphasizes local reconstruction but
provides limited control over global semantic structure. To address this, we propose a dual-teacher
contrastive distillation framework for multispectral imagery that aligns the student's pretraining
objective with the contrastive self-distillation paradigm of modern optical vision foundation models
(VFMs). Our approach combines a multispectral teacher with an optical VFM teacher, enabling coherent
cross-modal representation learning. Experiments across diverse optical and multispectral benchmarks
show that our model adapts to multispectral data without compromising performance on optical-only
inputs, achieving state-of-the-art results in both settings, with average improvements of 3.64
percentage points in semantic segmentation, 1.2 in change detection, and 1.31 in classification.
This demonstrates that contrastive distillation provides a principled and efficient approach to
scalable representation learning across heterogeneous EO data sources.

