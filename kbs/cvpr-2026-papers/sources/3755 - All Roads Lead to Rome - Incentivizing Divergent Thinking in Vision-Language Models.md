---
doc_type: source
venue: CVPR 2026
paper_index: 3755
---

# 3755. All Roads Lead to Rome: Incentivizing Divergent Thinking in Vision-Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tian_All_Roads_Lead_to_Rome_Incentivizing_Divergent_Thinking_in_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tian_All_Roads_Lead_to_Rome_Incentivizing_Divergent_Thinking_in_Vision-Language_CVPR_2026_paper.pdf
- Authors: Tian, Xinyu, Zou, Shu, Yang, Zhaoyuan, He, Mengqi, Tu, Peter, Zhang, Jing
- Local PDF: not downloaded

## Linked summary

- [[summaries/3755 - All Roads Lead to Rome - Incentivizing Divergent Thinking in Vision-Language Models]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Recent studies have demonstrated that Reinforcement Learning (RL), notably Group Relative Policy
Optimization (GRPO), can intrinsically elicit and enhance the reasoning capabilities of
Vision-Language Models (VLMs). However, despite the promise, the underlying mechanisms that drive
the effectiveness of RL models as well as their limitations remain underexplored. In this paper, we
highlight a fundamental behavioral distinction between RL and base models, where the former engages
in deeper yet narrow reasoning, while base models, despite less refined along individual path,
exhibit broader and more diverse thinking patterns. Through further analysis of training dynamics,
we show that GRPO is prone to diversity collapse, causing models to prematurely converge to a
limited subset of reasoning strategies while discarding the majority of potential alternatives,
leading to local optima and poor scalability. To address this, we propose Multi-Group Policy
Optimization (MUPO), a simple yet effective approach designed to incentivize divergent thinking
across multiple solutions, and demonstrate its effectiveness on established benchmarks.

