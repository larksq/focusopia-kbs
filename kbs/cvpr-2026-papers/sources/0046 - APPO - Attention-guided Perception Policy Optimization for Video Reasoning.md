---
doc_type: source
venue: CVPR 2026
paper_index: 46
---

# 0046. APPO: Attention-guided Perception Policy Optimization for Video Reasoning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Du_APPO_Attention-guided_Perception_Policy_Optimization_for_Video_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Du_APPO_Attention-guided_Perception_Policy_Optimization_for_Video_Reasoning_CVPR_2026_paper.pdf
- Authors: Du, Henghui, Zhou, Chang, Chen, Xi, Hu, Di
- Local PDF: not downloaded

## Linked summary

- [[summaries/0046 - APPO - Attention-guided Perception Policy Optimization for Video Reasoning]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Complex video reasoning, actually, relies excessively on fine-grained perception rather than on
expert (e.g., Ph.D, Science)-level reasoning.Through extensive empirical observation, we have
recognized the critical impact of perception.In particular, when perception ability is almost fixed,
enhancing reasoning from Qwen3-8B to OpenAI-o3 yields only 0.7% performance improvement. Conversely,
even minimal change in perception model scale (from 7B to 32B) boosts performance by 1.4%,
indicating enhancing perception, rather than reasoning, is more critical to improve
performance.Therefore, exploring how to enhance perception ability through reasoning without the
need for expensive fine-grained annotation information is worthwhile.To achieve this goal, we
specially propose APPO, the Attention-guided Perception Policy Optimization algorithm that leverages
token-level dense rewards to improve model's fine-grained perception.The core idea behind APPO is to
optimize those tokens from different responses that primarily focus on the same crucial video frame
(called intra-group perception tokens).Experimental results on diverse video benchmarks and models
with different scales (3/7B) demonstrate APPO consistently outperforms GRPO and DAPO (0.5% 4%). We
hope our work provides a promising approach to effectively enhance model's perception abilities
through reasoning in a low-cost manner, serving diverse scenarios and demands.

