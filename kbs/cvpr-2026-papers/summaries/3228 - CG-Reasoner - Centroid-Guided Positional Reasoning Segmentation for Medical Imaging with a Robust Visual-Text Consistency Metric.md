---
doc_type: short
full_text: sources/3228 - CG-Reasoner - Centroid-Guided Positional Reasoning Segmentation for Medical Imaging with a Robust Visual-Text Consistency Metric.md
---

# 3228. CG-Reasoner: Centroid-Guided Positional Reasoning Segmentation for Medical Imaging with a Robust Visual-Text Consistency Metric

**Source type:** CVPR 2026 accepted paper
**Paper title:** CG-Reasoner: Centroid-Guided Positional Reasoning Segmentation for Medical Imaging with a Robust Visual-Text Consistency Metric
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Polamreddy_CG-Reasoner_Centroid-Guided_Positional_Reasoning_Segmentation_for_Medical_Imaging_with_a_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Polamreddy_CG-Reasoner_Centroid-Guided_Positional_Reasoning_Segmentation_for_Medical_Imaging_with_a_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate and interpretable medical image segmentation remains a major challenge, as existing deep
learning models primarily optimize pixel-level accuracy while overlooking positional reasoning--an
essential component for automated report generation and clinical interpretability. We introduce
CG-Reasoner, a novel centroid-guided cross-modal framework that jointly performs medical image
segmentation and positional reasoning. CG-Reasoner integrates a multimodal large language model
(LLM), a newly designed light-weight encoder-decoder architecture, and a Text2Centroid module that
predicts lesion centroids from reasoning embeddings--enabling the model to produce both accurate
segmentation masks and spatially coherent, clinically meaningful reasoning explanations.
Furthermore, we propose PRScore (Positional-Reasoning Score), a robust evaluation metric that
jointly measures the spatial and semantic alignment between generated reasoning text and
segmentation masks. Experiments on six medical datasets across different imaging modalities
demonstrate that CG-Reasoner achieves state-of-the-art performance, offering precise segmentation,
spatially coherent reasoning, and clinically interpretable visual-textual explanations within a
unified framework. The source code is available at https://github.com/lpmm2025/CG-Reasoner.

## Key concepts

- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/reasoning-segmentation|Reasoning Segmentation]]

## Source note

- [[sources/3228 - CG-Reasoner - Centroid-Guided Positional Reasoning Segmentation for Medical Imaging with a Robust Visual-Text Consistency Metric]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Polamreddy, Lakshmikar Reddy, Ma, Ming

