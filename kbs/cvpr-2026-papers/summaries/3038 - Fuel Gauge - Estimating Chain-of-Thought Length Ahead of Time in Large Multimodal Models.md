---
doc_type: short
full_text: sources/3038 - Fuel Gauge - Estimating Chain-of-Thought Length Ahead of Time in Large Multimodal Models.md
---

# 3038. Fuel Gauge: Estimating Chain-of-Thought Length Ahead of Time in Large Multimodal Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fuel Gauge: Estimating Chain-of-Thought Length Ahead of Time in Large Multimodal Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Fuel_Gauge_Estimating_Chain-of-Thought_Length_Ahead_of_Time_in_Large_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Fuel_Gauge_Estimating_Chain-of-Thought_Length_Ahead_of_Time_in_Large_CVPR_2026_paper.pdf

## Abstract-backed summary

Reasoning Large Multi-modality Models (LMMs) have become the de facto choice for many applications.
However, these models rely on a Chain-of-Thought (CoT) process that is lengthy and unpredictable at
runtime, often resulting in inefficient use of computational resources (due to memory fragmentation)
and sub-optimal accuracy (due to under- and over-thinking). Empirical evidence shows a strong
correlation between CoT length and task difficulty. This suggests that the CoT length can be
estimated ahead of time based on a hidden parameter representing the amount of "fuel" available to
support the reasoning process. Based on this insight, we propose Fuel Gauge, the first method which
extracts this hidden signal and predicts CoT length ahead of time. We demonstrate the utility on the
Fuel Gauge on two downstream tasks: predictive KV cache allocation, which addresses memory
fragmentation in LMM serving systems, and CoT length modulation, which mitigates under-thinking and
over-thinking. Extensive experiments on LMMs across text-only, image-text, and video-text question
answering benchmarks demonstrate the effectiveness, generalizability, and practical value of Fuel
Gauge. For example, on the GPQA-Diamond benchmark, our Fuel Gauge achieves less than half the CoT
length prediction error compared to the baseline; this translates into a 13.37x reduction in the
memory allocation frequency.

## Key concepts

- [[concepts/multimodal-chain-of-thought-reasoning|Multimodal Chain-of-Thought Reasoning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3038 - Fuel Gauge - Estimating Chain-of-Thought Length Ahead of Time in Large Multimodal Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yuedong, Wei, Xiwen, Munir, Mustafa, Marculescu, Radu

