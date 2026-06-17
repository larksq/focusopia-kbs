---
doc_type: short
full_text: sources/2736 - VLM-PTQ - Efficient Post-Training Quantization for Large Vision-Language Models.md
---

# 2736. VLM-PTQ: Efficient Post-Training Quantization for Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** VLM-PTQ: Efficient Post-Training Quantization for Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_VLM-PTQ_Efficient_Post-Training_Quantization_for_Large_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_VLM-PTQ_Efficient_Post-Training_Quantization_for_Large_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Post-training quantization (PTQ) serves as a vital technique for efficiently compressing large-scale
models, with weight-compensation methods such as GPTQ (symmetric calibration) and GPTAQ (asymmetric
calibration) showing remarkable success. However, directly applying these methods to Vision-Language
Models (VLMs) exposes two notable shortcomings: 1) the standard rounding-to-nearest (RTN) method is
suboptimal for the asymmetric objective, failing to account for residual-induced shifts in the
optimal quantization target; and 2) all input channels are processed uniformly across modalities,
overlooking the distinct information densities. In this paper, we introduce VLM-PTQ, an asymmetric
post-training quantization framework for VLMs. First, we derive a closed-form correction term that
shifts the quantization target, which explicitly accounts for the output residual and the
corresponding inverse Hessian column, yielding a better local optimum than RTN. Second, we propose a
modality-aware quantization that differentiates channel importance between vision and language
tokens, allowing the quantizer to pre-compute better quantization parameters through a lightweight
search. Our method extends weight-compensation methods with minimal overhead while achieving
significant performance improvements in low-bit scenarios. Extensive experiments demonstrate that
VLM-PTQ achieves competitive results compared to existing methods, effectively compressing models
from 1B to 72B parameters on a single GPU.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/post-training-quantization|Post-Training Quantization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2736 - VLM-PTQ - Efficient Post-Training Quantization for Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Deng, Juncan, Huang, Kejie

