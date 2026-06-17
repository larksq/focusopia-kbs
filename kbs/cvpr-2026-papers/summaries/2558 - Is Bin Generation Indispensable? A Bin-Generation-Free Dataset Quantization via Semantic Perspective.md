---
doc_type: short
full_text: sources/2558 - Is Bin Generation Indispensable? A Bin-Generation-Free Dataset Quantization via Semantic Perspective.md
---

# 2558. Is Bin Generation Indispensable? A Bin-Generation-Free Dataset Quantization via Semantic Perspective

**Source type:** CVPR 2026 accepted paper
**Paper title:** Is Bin Generation Indispensable? A Bin-Generation-Free Dataset Quantization via Semantic Perspective
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_Is_Bin_Generation_Indispensable_A_Bin-Generation-Free_Dataset_Quantization_via_Semantic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_Is_Bin_Generation_Indispensable_A_Bin-Generation-Free_Dataset_Quantization_via_Semantic_CVPR_2026_paper.pdf

## Abstract-backed summary

Dataset quantization has recently emerged as a promising solution for mitigating the computational
and memory challenges of large-scale datasets. However, existing approaches rely on a bin generation
step that is computationally expensive and inefficient for large-scale datasets. Moreover, a fixed
drop ratio in its patch dropping step fails to adapt to the diverse redundancy levels across
samples, which degrades the representational quality of the quantized coreset. To address these
limitations, we present Bin-Generation-Free Dataset Quantization (BGFDQ), a fully restructured
framework that incorporates a simple yet effective KNN-based neighbor identification and
neighbor-aware coreset selection strategy. We theoretically demonstrate that the proposed selection
strategy achieves superior sampling efficiency compared to bin-generation-based methods.
Additionally, we introduce an adaptive patch dropping strategy to further enhance the quality of the
quantized dataset. Extensive experiments on four image classification benchmarks show that BGFDQ
consistently outperforms state-of-the-art baselines. In particular, we achieve up to 5% validation
accuracy improvement on CIFAR-100. Moreover, our framework successfully scales to datasets
containing up to 10^5 same-class samples while existing bin-generation-based approaches fail due to
memory constraints. Code is available at https://github.com/MaijieDeng/BGFDQ.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2558 - Is Bin Generation Indispensable? A Bin-Generation-Free Dataset Quantization via Semantic Perspective]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Deng, Maijie, Li, Yuhua, Zou, Yixiong, Wu, Yao, Ma, Chenru

