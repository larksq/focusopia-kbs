---
doc_type: short
full_text: sources/2885 - TWEO - Transformers Without Extreme Outliers Enables FP8 Training And Quantization For Dummies.md
---

# 2885. TWEO: Transformers Without Extreme Outliers Enables FP8 Training And Quantization For Dummies

**Source type:** CVPR 2026 accepted paper
**Paper title:** TWEO: Transformers Without Extreme Outliers Enables FP8 Training And Quantization For Dummies
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_TWEO_Transformers_Without_Extreme_Outliers_Enables_FP8_Training_And_Quantization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_TWEO_Transformers_Without_Extreme_Outliers_Enables_FP8_Training_And_Quantization_CVPR_2026_paper.pdf

## Abstract-backed summary

Native FP8 support in modern hardware is essential for training large Transformers, but is severely
hindered by extreme activation outliers. Existing solutions either rely on complex mixed-precision
engineering or invasive architectural modifications. This paper fundamentally challenges the
conventional wisdom that outliers are data-driven. We demonstrate that extreme outliers are a
data-independent, mechanically-produced artifact of training, originating from specific structural
properties of the weight matrices (i.e., colinearity). Based on this insight, we propose TWEO
(Transformers Without Extreme Outliers), a novel, non-invasive loss function. TWEO effectively
prevents extreme outliers via a very simple loss term, which reduces outliers from 10000+ to less
than 20. TWEO then enables full-model FP8 pre-training with neither engineering tricks nor
architectural changes for both LLM and ViT. When standard FP8 training catastrophically collapses,
TWEO achieves performance comparable to the BF16 baseline while delivering a 36% increase in
training throughput. Also, TWEO enables a new quantization paradigm. Hardware-friendly W8A8
per-tensor static quantization of LLMs, previously considered completely unusable due to outliers,
achieves SOTA performance for the first time on TWEO-trained models.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/post-training-quantization|Post-Training Quantization]]

## Source note

- [[sources/2885 - TWEO - Transformers Without Extreme Outliers Enables FP8 Training And Quantization For Dummies]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Guang, Shao, Jie, Tang, Ningyuan, Liu, Xinyao, Wu, Jianxin

