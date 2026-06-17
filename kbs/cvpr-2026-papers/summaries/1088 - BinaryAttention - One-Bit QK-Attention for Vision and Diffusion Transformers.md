---
doc_type: short
full_text: sources/1088 - BinaryAttention - One-Bit QK-Attention for Vision and Diffusion Transformers.md
---

# 1088. BinaryAttention: One-Bit QK-Attention for Vision and Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** BinaryAttention: One-Bit QK-Attention for Vision and Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiao_BinaryAttention_One-Bit_QK-Attention_for_Vision_and_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiao_BinaryAttention_One-Bit_QK-Attention_for_Vision_and_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Transformers have achieved widespread and remarkable success, while the computational complexity of
their attention modules remains a major bottleneck for vision tasks. Existing methods mainly employ
8-bit or 4-bit quantization to balance efficiency and accuracy. In this paper, with theoretical
justification, we indicate that binarization of attention preserves the essential similarity
relationships, and propose BinaryAttention, an effective method for fast and accurate 1-bit
qk-attention. Specifically, we retain only the sign of queries and keys in computing the attention,
and replace the floating dot products with bit-wise operations, significantly reducing the
computational cost. We mitigate the inherent information loss under 1-bit quantization by
incorporating a learnable bias, and enable end-to-end acceleration. To maintain the accuracy of
attention, we adopt quantization-aware training and self-distillation techniques, mitigating
quantization errors while ensuring sign-aligned similarity. BinaryAttention is more than 2xfaster
than FlashAttention2 on A100 GPUs. Extensive experiments on vision transformer and diffusion
transformer benchmarks demonstrate that BinaryAttention matches or even exceeds full-precision
attention, validating its effectiveness. Our work provides a highly efficient and effective
alternative to full-precision attention, pushing the frontier of low-bit transformers for vision
tasks. The codes and models can be found at https://github.com/EdwardChasel/BinaryAttention.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]

## Source note

- [[sources/1088 - BinaryAttention - One-Bit QK-Attention for Vision and Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiao, Chaodong, Zhang, Zhengqiang, Zhang, Lei

