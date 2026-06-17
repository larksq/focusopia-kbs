---
doc_type: short
full_text: sources/0951 - VL-DPO - Vision-Language-Guided Finetuning for Preference-Aligned Autonomous Driving.md
---

# 0951. VL-DPO: Vision-Language-Guided Finetuning for Preference-Aligned Autonomous Driving

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** VL-DPO: Vision-Language-Guided Finetuning for Preference-Aligned Autonomous Driving
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.20082v1
- PDF: https://arxiv.org/pdf/2605.20082v1

## Abstract-backed summary

The rapid growth of autonomous driving datasets has enabled the scaling of powerful motion
forecasting models. While large-scale pretraining provides strong performance, the standard
imitation objective may not fully capture the complex nuances of human driving preferences.
Meanwhile, recent advances in vision-language models (VLMs) have demonstrated impressive reasoning
and commonsense understanding. Building on these capabilities, this paper presents VL-DPO, a
vision-language-guided framework that aligns ego-vehicle motion forecasting models with human
preferences. Our approach leverages a VLM as a zero-shot reasoner to automatically generate
preference pairs from a pretrained model's rollouts, which are then used to finetune the model via
Direct Preference Optimization (DPO). We finetune our models on the Waymo Open End-to-End Driving
Dataset (WOD-E2E) and evaluate performance against held-out human preference annotations using rater
feedback score (RFS) and average displacement error (ADE). Our experiments confirm that the VLM's
trajectory selection is a high-quality proxy for human preference. Our final model, VL-DPO, yields
an 11.94% increase in RFS and a 10.01% reduction in ADE over the pretrained model.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/has-enabled|Has Enabled]]
- [[concepts/have-demonstrated|Have Demonstrated]]

## Source note

- [[sources/0951 - VL-DPO - Vision-Language-Guided Finetuning for Preference-Aligned Autonomous Driving]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhefan Xu, Ghassen Jerfel, Marina Haliem, Qi Zhao, Jeonhyung Kang, Khaled S. Refaat

