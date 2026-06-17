---
doc_type: short
full_text: sources/2243 - MoDES - Accelerating Mixture-of-Experts Multimodal Large Language Models via Dynamic Expert Skipping.md
---

# 2243. MoDES: Accelerating Mixture-of-Experts Multimodal Large Language Models via Dynamic Expert Skipping

**Source type:** CVPR 2026 accepted paper
**Paper title:** MoDES: Accelerating Mixture-of-Experts Multimodal Large Language Models via Dynamic Expert Skipping
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_MoDES_Accelerating_Mixture-of-Experts_Multimodal_Large_Language_Models_via_Dynamic_Expert_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_MoDES_Accelerating_Mixture-of-Experts_Multimodal_Large_Language_Models_via_Dynamic_Expert_CVPR_2026_paper.pdf

## Abstract-backed summary

Mixture-of-Experts (MoE) Multimodal large language models (MLLMs) excel at vision-language tasks,
but they suffer from high computational inefficiency. To reduce inference overhead, expert skipping
methods have been proposed to deactivate redundant experts based on the current input tokens.
However, we find that applying these methods--originally designed for unimodal large language models
(LLMs)--to MLLMs results in considerable performance degradation. This is primarily because such
methods fail to account for the heterogeneous contributions of experts across MoE layers and
modality-specific behaviors of tokens within these layers. Motivated by these findings, we propose
MoDES, the first training-free framework that adaptively skips experts to enable efficient and
accurate MoE MLLM inference. It incorporates a globally-modulated local gating (GMLG) mechanism that
integrates global layer-wise importance into local routing probabilities to accurately estimate
per-token expert importance. A dual-modality thresholding (DMT) method is then applied, which
processes tokens from each modality separately, to derive the skipping schedule. To set the optimal
thresholds, we introduce a frontier search algorithm that exploits monotonicity properties, cutting
convergence time from several days to a few hours. Extensive experiments for 3 model series across
13 benchmarks demonstrate that MoDES far outperforms previous approaches. For instance, when
skipping 88% experts for Qwen3-VL-MoE-30B-A3B-Instruct, the performance boost is up to **10.67%**
(97.33% vs. 86.66%). Furthermore, MoDES significantly enhances inference speed, improving the
prefilling time by **2.16x** and the decoding time by **1.26x**.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2243 - MoDES - Accelerating Mixture-of-Experts Multimodal Large Language Models via Dynamic Expert Skipping]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Yushi, Wang, Zining, Yuan, Zhihang, Ding, Yifu, Gong, Ruihao, Guo, Jinyang, Liu, Xianglong, Zhang, Jun

