---
doc_type: short
full_text: sources/0026 - Quant Experts - Token-aware Adaptive Error Reconstruction with Mixture of Experts for Large Vision-Language Models Quantization.md
---

# 0026. Quant Experts: Token-aware Adaptive Error Reconstruction with Mixture of Experts for Large Vision-Language Models Quantization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Quant Experts: Token-aware Adaptive Error Reconstruction with Mixture of Experts for Large Vision-Language Models Quantization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jia_Quant_Experts_Token-aware_Adaptive_Error_Reconstruction_with_Mixture_of_Experts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jia_Quant_Experts_Token-aware_Adaptive_Error_Reconstruction_with_Mixture_of_Experts_CVPR_2026_paper.pdf

## Abstract-backed summary

Post-Training Quantization (PTQ) has emerged as an effective technique for alleviating the
substantial computational and memory overheads of Vision-Language Models (VLMs) by compressing both
weights and activations without retraining the full model. Existing PTQ methods primarily rely on
static identification and global compensation of sensitive or outlier channels, yet they often
overlook the distributional differences of these important channels across inputs, leading to
unsatisfactory quantization. In this work, we observe that the distributions and occurrence
frequencies of important channels vary significantly both across modalities and among tokens, even
within the same modality. Accordingly, we propose Quant Experts (QE), a token-aware adaptive error
compensation with mixture-of-experts for VLMs quantization. QE divides the important channels into
token-independent and token-dependent groups. For the former, a shared expert is designed for most
tokens to compensate for global quantization error using a low-rank adapter. For the latter, routed
experts including multiple routed low-rank adapters are elaborated to compensate for local
quantization error related to specific tokens. Extensive experiments demonstrate that QE
consistently enhances task accuracy across various quantization settings and model scales, ranging
from 2B to 70B parameters, while maintaining performance comparable to full-precision models.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0026 - Quant Experts - Token-aware Adaptive Error Reconstruction with Mixture of Experts for Large Vision-Language Models Quantization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jia, Chenwei, Li, Baoting, Zhang, Xuchong, Wei, Mingzhuo, Lin, Bochen, Sun, Hongbin

