---
doc_type: short
full_text: sources/0964 - HiFICL - High-Fidelity In-Context Learning for Multimodal Tasks.md
---

# 0964. HiFICL: High-Fidelity In-Context Learning for Multimodal Tasks

**Source type:** CVPR 2026 accepted paper
**Paper title:** HiFICL: High-Fidelity In-Context Learning for Multimodal Tasks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_HiFICL_High-Fidelity_In-Context_Learning_for_Multimodal_Tasks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_HiFICL_High-Fidelity_In-Context_Learning_for_Multimodal_Tasks_CVPR_2026_paper.pdf

## Abstract-backed summary

In-Context Learning (ICL) is a significant paradigm for Large Multimodal Models (LMMs), using a few
in-context demonstrations (ICDs) for new task adaptation. However, its performance is sensitive to
demonstration configurations and computationally expensive. Mathematically, the influence of these
demonstrations can be decomposed into a dynamic mixture of the standard attention output and the
context values. Current approximation methods simplify this process by learning a "shift vector".
Inspired by the exact decomposition, we introduce High-Fidelity In-Context Learning (HiFICL) to more
faithfully model the ICL mechanism. HiFICL consists of three key components: 1) a set of "virtual
key-value pairs" to act as a learnable context, 2) a low-rank factorization for stable and
regularized training, and 3) a simple end-to-end training objective. From another perspective, this
mechanism constitutes a form of context-aware Parameter-Efficient Fine-Tuning (PEFT). Extensive
experiments show that HiFICL consistently outperforms existing approximation methods on several
multimodal benchmarks.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0964 - HiFICL - High-Fidelity In-Context Learning for Multimodal Tasks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Xiaoyu, Liu, Yuhang, Kang, Xuanshuo, Luo, Zheng, Lou, Fangqi, Wu, Xiaohua, Xiong, Zihan

