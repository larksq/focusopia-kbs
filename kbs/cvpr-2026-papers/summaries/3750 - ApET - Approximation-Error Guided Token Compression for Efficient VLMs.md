---
doc_type: short
full_text: sources/3750 - ApET - Approximation-Error Guided Token Compression for Efficient VLMs.md
---

# 3750. ApET: Approximation-Error Guided Token Compression for Efficient VLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** ApET: Approximation-Error Guided Token Compression for Efficient VLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_ApET_Approximation-Error_Guided_Token_Compression_for_Efficient_VLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_ApET_Approximation-Error_Guided_Token_Compression_for_Efficient_VLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent Vision-Language Models (VLMs) have demonstrated remarkable multimodal understanding
capabilities, yet the redundant visual tokens incur prohibitive computational overhead and degrade
inference efficiency. Prior studies typically relies on [CLS] attention or text-vision
cross-attention to identify and discard redundant visual tokens. Despite promising results, such
solutions are prone to introduce positional bias and, more critically, are incompatible with
efficient attention kernels such as FlashAttention, limiting their practical deployment for VLM
acceleration. In this paper, we step away from attention dependencies and revisit visual token
compression from an information-theoretic perspective, aiming to maximally preserve visual
information without any attention involvement. We present ApET, an Approximation-Error Token
compression framework. ApET first reconstructs the original visual tokens with a small set of basis
tokens via linear approximation, then leverages the approximation error to identify and drop the
least informative tokens. Extensive experiments across multiple VLMs and benchmarks demonstrate that
ApET retains 95.2% of the original performance on image-understanding tasks and even attains 100.4%
on video-understanding tasks, while compressing the token budgets by 88.9% and 87.5%, respectively.
Thanks to its attention-free design, ApET seamlessly integrates with FlashAttention, enabling
further inference acceleration and making VLM deployment more practical.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/3750 - ApET - Approximation-Error Guided Token Compression for Efficient VLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Qiankun, Zhang, Ziyao, Wang, Haofei, Song, Zhen, Chen, Jie, Zheng, Hairong

