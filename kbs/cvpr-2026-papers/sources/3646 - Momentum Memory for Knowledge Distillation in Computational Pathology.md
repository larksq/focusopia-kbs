---
doc_type: source
venue: CVPR 2026
paper_index: 3646
---

# 3646. Momentum Memory for Knowledge Distillation in Computational Pathology

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_Momentum_Memory_for_Knowledge_Distillation_in_Computational_Pathology_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Momentum_Memory_for_Knowledge_Distillation_in_Computational_Pathology_CVPR_2026_paper.pdf
- Authors: Guo, Yongxin, Lu, Hao, Koyun, Onur C., Zhu, Zhengjie, Demir, Muhammet F., Gurcan, Metin N.
- Local PDF: not downloaded

## Linked summary

- [[summaries/3646 - Momentum Memory for Knowledge Distillation in Computational Pathology]]

## Concepts

- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

Multimodal learning that integrates genomics and histopathology has shown strong potential in cancer
diagnosis, yet its clinical translation is hindered by the limited availability of paired
histology-genomics data. Knowledge distillation (KD) offers a practical solution by transferring
genomic supervision into histopathology models, enabling accurate inference using histology alone.
However, existing KD methods rely on batch-local alignment, which introduces instability due to
limited within-batch comparisons and ultimately degrades performance.To address these limitations,
we propose Momentum Memory Knowledge Distillation (MoMKD), a cross-modal distillation framework
driven by a momentum-updated memory. This memory aggregates genomic and histopathology information
across batches, effectively enlarging the supervisory context available to each mini-batch.
Furthermore, we decouple the gradients of the genomics and histology branches, preventing genomic
signals from dominating histology feature learning during training and eliminating the modality-gap
issue at inference time.Extensive experiments on the TCGA-BRCA benchmark (HER2, PR, and ODX
classification tasks) and an independent in-house testing dataset demonstrate that MoMKD
consistently outperforms state-of-the-art MIL and multimodal KD baselines, delivering strong
performance and generalization under histology-only inference. Overall, MoMKD establishes a robust
and generalizable knowledge distillation paradigm for computational pathology.

