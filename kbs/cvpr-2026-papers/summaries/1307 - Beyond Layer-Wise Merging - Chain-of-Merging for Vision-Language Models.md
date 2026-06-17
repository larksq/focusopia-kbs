---
doc_type: short
full_text: sources/1307 - Beyond Layer-Wise Merging - Chain-of-Merging for Vision-Language Models.md
---

# 1307. Beyond Layer-Wise Merging: Chain-of-Merging for Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Layer-Wise Merging: Chain-of-Merging for Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Beyond_Layer-Wise_Merging_Chain-of-Merging_for_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Beyond_Layer-Wise_Merging_Chain-of-Merging_for_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

While model merging has demonstrated remarkable success for large language models (LLMs), its
application to vision-language models (VLMs) remains largely underexplored. Recent methods attempt
to enhance VLM reasoning capabilities by integrating specialized LLM parameters through layer-wise
merging. However, existing paradigms suffer from two critical limitations: (1) strict positional
correspondence, enforcing rigid one-to-one layer alignment, and (2) uniform merging weights applied
across all layers. These constraints fail to account for substantial functional disparities between
VLM and LLM layers, potentially misaligning incompatible layers and leading to detrimental parameter
combinations. To address these, we propose Chain-of-Merging (CoM), a framework that adaptively
adjusts merging plans for different images and questions, comprising two key stages: (1) Adaptive
Layer Matching, which identifies optimal layer pairings based on structural and semantic matching
scores while filtering incompatible pairings, and (2) Dynamic Weight Merging, which determines
layer-specific merging weights based on matching scores and employs spherical linear interpolation
to minimize memory overhead. Extensive experiments demonstrate that CoM achieves substantial
performance improvements, with Qwen2.5-VL-7B + Qwen2.5-Math-7B attaining a 4.4% average improvement
on mathematical reasoning benchmarks while enhancing general visual understanding, significantly
outperforming existing training-free methods.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1307 - Beyond Layer-Wise Merging - Chain-of-Merging for Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Xinyu, Dong, Yuxuan, Zhang, Lingling, Jia, Chengyou, Dang, ZhuoHang, Yao, Yixing, Wu, Yaqiang, Fernando, Basura, Liu, Jun

