---
doc_type: short
full_text: sources/3188 - OneThinker - All-in-one Reasoning Model for Image and Video.md
---

# 3188. OneThinker: All-in-one Reasoning Model for Image and Video

**Source type:** CVPR 2026 accepted paper
**Paper title:** OneThinker: All-in-one Reasoning Model for Image and Video
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feng_OneThinker_All-in-one_Reasoning_Model_for_Image_and_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feng_OneThinker_All-in-one_Reasoning_Model_for_Image_and_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Reinforcement learning (RL) has recently achieved remarkable success in eliciting visual reasoning
within Multimodal Large Language Models (MLLMs). However, existing approaches typically train
separate models for different tasks and treat image and video reasoning as disjoint domains. This
results in limited scalability toward a multimodal reasoning generalist, which restricts practical
versatility and hinders potential knowledge sharing across tasks and modalities.To this end, we
propose OneThinker, an all-in-one reasoning model that unifies image and video understanding across
diverse fundamental visual tasks, including question answering, captioning, spatial and temporal
grounding, tracking, and segmentation. To achieve this, we construct the OneThinker-600k training
corpus covering all these tasks and employ commercial models for CoT annotation, resulting in
OneThinker-SFT-340k for SFT cold start.Moreover, we propose EMA-GRPO to handle reward heterogeneity
in multi-task RL by tracking task-wise moving averages of reward standard deviations for balanced
optimization. Extensive experiments on diverse visual benchmarks show that OneThinker delivers
strong performance on 31 benchmarks, across 10 fundamental visual understanding tasks.Moreover, it
exhibits effective knowledge transfer between certain tasks and preliminary zero-shot generalization
ability, marking a step toward a unified multimodal reasoning generalist. All code, model, and data
are released.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]

## Source note

- [[sources/3188 - OneThinker - All-in-one Reasoning Model for Image and Video]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Feng, Kaituo, Zhang, Manyuan, Li, Hongyu, Fan, Kaixuan, Chen, Shuang, Jiang, Yilei, Zheng, Dian, Sun, Peiwen, Zhang, Yiyuan, Sun, Haoze, Feng, Yan, Pei, Peng, Cai, Xunliang, Yue, Xiangyu

