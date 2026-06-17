---
doc_type: short
full_text: sources/1422 - Towards Reasoning-Preserving Unlearning in Multimodal Large Language Models.md
---

# 1422. Towards Reasoning-Preserving Unlearning in Multimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Reasoning-Preserving Unlearning in Multimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Towards_Reasoning-Preserving_Unlearning_in_Multimodal_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Towards_Reasoning-Preserving_Unlearning_in_Multimodal_Large_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Machine unlearning aims to erase requested data from trained models without full retraining. For
Reasoning Multimodal Large Language Models (RMLLMs), this is uniquely challenging: intermediate
chain-of-thought steps can still leak sensitive information even when final answers are forgotten,
and overly aggressive interventions easily damage general reasoning ability. Yet no benchmark
jointly evaluates how well unlearning methods suppress reasoning-level leakage while preserving
reasoning competence. We address this gap with RMLLMU-Bench, the first benchmark for RMLLM
unlearning that extends standard forgetting metrics with dedicated measures of reasoning leakage and
reasoning retention. A systematic evaluation on RMLLMU-Bench reveals that existing unlearning
methods for MLLMs and Large (Language) Reasoning Models (LRMs) either leave substantial leakage in
the reasoning process or severely degrade reasoning performance. To address these gaps, we propose
R-MUSE (\underline R easoning-preserving \underline M LLM \underline U nlearning via \underline S
ubspace guidance and Adaptive St \underline E ering), a training-free and inference-time
intervention framework that steers internal representations to forget both answers and reasoning
traces while explicitly preserving general reasoning. Experiments on RMLLMU-Bench demonstrate that
R-MUSE achieves a substantially better balance between effective forgetting and reasoning retention.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1422 - Towards Reasoning-Preserving Unlearning in Multimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Hongji, Yu, Manjiang, Yao, Junchi, Singh, Priyanka, Li, Xue, Wang, Di, Hu, Lijie

