---
doc_type: short
full_text: sources/3410 - OddGridBench - Exposing the Lack of Fine-Grained Visual Discrepancy Sensitivity in Multimodal Large Language Models.md
---

# 3410. OddGridBench: Exposing the Lack of Fine-Grained Visual Discrepancy Sensitivity in Multimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** OddGridBench: Exposing the Lack of Fine-Grained Visual Discrepancy Sensitivity in Multimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Weng_OddGridBench_Exposing_the_Lack_of_Fine-Grained_Visual_Discrepancy_Sensitivity_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Weng_OddGridBench_Exposing_the_Lack_of_Fine-Grained_Visual_Discrepancy_Sensitivity_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large language models (MLLMs) have achieved remarkable performance across a wide range of
vision-language tasks. However, their ability in low-level visual perception, particularly in
detecting fine-grained visual discrepancies, remains underexplored and lacks systematic analysis.In
this work, we introduce OddGridBench, a controllable benchmark for evaluating the visual discrepancy
sensitivity of MLLMs. OddGridBench comprises over 1,400 grid-based images, where a single element
differs from all others by one or multiple visual attributes such as color, size, rotation, or
position.Experiments reveal that all evaluated MLLMs, including open-source families such as
Qwen3-VL and InternVL3.5, and proprietary systems like Gemini-2.5-Pro and GPT-5, perform far below
human levels in visual discrepancy detection. We further propose OddGrid-GRPO, a reinforcement
learning framework that integrates curriculum learning and distance-aware reward. By progressively
controlling the difficulty of training samples and incorporating spatial proximity constraints into
the reward design, OddGrid-GRPO significantly enhances the model's fine-grained visual
discrimination ability.We hope OddGridBench and OddGrid-GRPO will lay the groundwork for advancing
perceptual grounding and visual discrepancy sensitivity in multimodal intelligence.All resources
will be publicly released upon acceptance.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3410 - OddGridBench - Exposing the Lack of Fine-Grained Visual Discrepancy Sensitivity in Multimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Weng, Tengjin, Jiang, Wenhao, Wang, Jingyi, Li, Ming, Ma, Lin, Ming, Zhong

