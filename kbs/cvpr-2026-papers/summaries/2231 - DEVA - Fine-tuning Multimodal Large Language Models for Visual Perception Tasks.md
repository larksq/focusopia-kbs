---
doc_type: short
full_text: sources/2231 - DEVA - Fine-tuning Multimodal Large Language Models for Visual Perception Tasks.md
---

# 2231. DEVA: Fine-tuning Multimodal Large Language Models for Visual Perception Tasks

**Source type:** CVPR 2026 accepted paper
**Paper title:** DEVA: Fine-tuning Multimodal Large Language Models for Visual Perception Tasks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Das_DEVA_Fine-tuning_Multimodal_Large_Language_Models_for_Visual_Perception_Tasks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Das_DEVA_Fine-tuning_Multimodal_Large_Language_Models_for_Visual_Perception_Tasks_CVPR_2026_paper.pdf

## Abstract-backed summary

Fine-tuning large language models (LLMs) using reinforcement learning (RL) objectives has gained
traction, especially in scenarios where labeled data is limited. Building on its success in the
language domain, recent efforts have extended RL-based fine-tuning to multimodal tasks. Visual-RFT,
for instance, applied Group Relative Policy Optimization (GRPO) to fine-tune multimodal LLMs (MLLMs)
across various visual perception benchmarks, achieving notable improvements over standard supervised
fine-tuning (SFT). However, its scope was limited by a narrow evaluation of RL adaptation
strategies. In this work, we expand the landscape by introducing new RL-based baselines on the same
benchmarks and conducting a deeper analysis of GRPO's training dynamics. We identify key
limitations--such as reduced generation diversity, constrained policy exploration, and suboptimal
reward formulation and aggregation. To address these, we propose DEVA: a framework that enhances
Diversity via a flow-based training objective, encourages broader policy Exploration through global
entropic regularization, and leverages alignment Volume as a non-verifiable reward combined with
harmonic Aggregation. Applied to GRPO and other RL methods, DEVA delivers consistent gains in both
quantitative (+5 to +13 points) and qualitative metrics. We further provide visualizations,
ablations, and analyses to unpack the contributions of each component in our framework.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2231 - DEVA - Fine-tuning Multimodal Large Language Models for Visual Perception Tasks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Das, Debasmit, Hayat, Munawar, Porikli, Fatih

