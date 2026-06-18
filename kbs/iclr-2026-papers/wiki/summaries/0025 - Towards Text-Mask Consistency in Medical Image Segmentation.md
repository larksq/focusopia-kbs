---
doc_type: short
full_text: sources/0025 - Towards Text-Mask Consistency in Medical Image Segmentation.md
---

# Towards Text-Mask Consistency in Medical Image Segmentation

**Source links:** [OpenReview](https://openreview.net/forum?id=riOevy2RwZ) · [PDF](https://openreview.net/pdf/f1b045fec378e507eb73efe3388189dbf36d4e3f.pdf)

## Overview
This ICLR 2026 poster introduces **Consistency-enhanced Two-stage Segmentation (C2Seg)** for medical image segmentation with vision-language models. The paper focuses on a recurring failure mode: predicted masks may conflict with the accompanying clinical text, especially when prompts describe multiple sites or multiple lesions.

## Main idea
The authors identify two core causes of poor text-mask consistency:

1. **Templated clinical language** leads hard contrastive learning to treat many semantically similar samples as false negatives, weakening cross-modal alignment.
2. **Vision-dominant one-way cross-attention** is not sufficient to inject text semantics into spatial visual representations in a structurally consistent way.

To address these issues, C2Seg is designed as a **two-stage pipeline**:

- **Pretraining stage:** **Cluster-aware Contrastive Learning** uses a frozen strong baseline to build an intra-batch text similarity matrix as soft labels. This reduces false negative conflicts and encourages more discriminative visual features.
- **Fusion stage:** A **Bidirectional Complementary Attention Module** lets each modality dominate attention along its own path, improving deep interaction and structural alignment between image and text.

## Additional mechanism
The method also uses **KAN-based Attention Gating** to increase the expressive power of multimodal features. The paper emphasizes that this improves the ability of the model to combine language cues with spatial segmentation structure.

## Findings
According to the abstract, C2Seg improves both:

- **text-mask consistency**, and
- **segmentation accuracy**

across **four public medical imaging datasets**.

The approach achieves these gains **without updating the language encoder**, which suggests the improvements come mainly from better contrastive supervision and fusion design rather than changing the text backbone.

## Key concepts
- [[concepts/vision-language-models]]
- [[concepts/medical-image-segmentation]]
- [[concepts/contrastive-learning]]
- [[concepts/cross-modal-alignment]]
- [[concepts/cross-attention]]
- [[concepts/multimodal-fusion]]
- [[concepts/attention-mechanisms]]
- [[concepts/kolmogorov-arnold-networks]]

## Takeaway
The paper argues that improving medical segmentation with language guidance requires more than standard contrastive learning and one-way fusion; it needs **softened contrastive supervision** plus **bidirectional, spatially aware multimodal interaction** to keep text and masks consistent.

## Related Concepts
- [[concepts/cluster-aware-contrastive-learning]]
- [[concepts/bidirectional-complementary-attention]]
- [[concepts/kan-based-attention-gating]]
- [[concepts/multi-modal-learning]]
- [[concepts/loss-design]]
- [[concepts/cross-lingual-alignment]]
- [[concepts/instruction-tuning]]
