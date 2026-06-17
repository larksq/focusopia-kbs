---
doc_type: short
full_text: sources/1102 - CARE - A Molecular-Guided Foundation Model with Adaptive Region Modeling for Whole Slide Image Analysis.md
---

# 1102. CARE: A Molecular-Guided Foundation Model with Adaptive Region Modeling for Whole Slide Image Analysis

**Source type:** CVPR 2026 accepted paper
**Paper title:** CARE: A Molecular-Guided Foundation Model with Adaptive Region Modeling for Whole Slide Image Analysis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_CARE_A_Molecular-Guided_Foundation_Model_with_Adaptive_Region_Modeling_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_CARE_A_Molecular-Guided_Foundation_Model_with_Adaptive_Region_Modeling_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Foundation models have achieved success in computational pathology, demonstrating generalization
across histopathology tasks. However, existing models overlook the heterogeneous and non-uniform
organization of regions of interest (ROIs) because they rely on natural image backbones not tailored
for tissue morphology. Consequently, they fail to capture the coherent tissue architecture beyond
patches, limiting interpretability and clinical relevance. To address these challenges, we present
Cross-modal Adaptive Region Encoder (CARE), a foundation model for pathology that partitions WSIs
into several morphologically relevant regions. Specifically, CARE employs a two-stage pretraining
strategy: (1) a self-supervised unimodal pretraining stage that learns morphological representations
from 34,277 whole-slide images (WSIs) without segmentation annotations, and (2) a cross-modal
alignment stage that leverages RNA and protein profiles to refine the construction and
representation of adaptive regions. This molecular guidance enables CARE to identify biologically
relevant patterns and generate irregular yet coherent tissue regions, selecting the representative
area as ROI. CARE supports a broad range of pathology-related tasks, using either the ROI feature or
the slide-level feature obtained by aggregating adaptive regions. Based on only one-tenth of the
pretraining data typically used by mainstream foundation models, CARE achieves superior average
performance across 33 downstream benchmarks, including morphological classification, molecular
prediction, and survival analysis, and outperforms other foundation model baselines overall.

## Key concepts

- [[concepts/histopathology-image-analysis|Histopathology Image Analysis]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1102 - CARE - A Molecular-Guided Foundation Model with Adaptive Region Modeling for Whole Slide Image Analysis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Di, Gong, Zhangpeng, Pang, Xiaobo, Liu, Jiashuai, Lu, Junbo, Cui, Hao, Ge, Jiusong, Zeng, Zhi, Yi, Kai, Li, Yinghua, Liu, Si, Yu, Tingsong, Wang, Haoran, Crispin-Ortuzar, Mireia, Yu, Weimiao, Li, Chen, Gao, Zeyu

