---
doc_type: short
full_text: sources/0723 - IntentionVLA - Generalizable and Efficient Embodied Intention Reasoning for Human�Robot Interaction.md
---

# 0723. IntentionVLA: Generalizable and Efficient Embodied Intention Reasoning for Human�Robot Interaction

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** IntentionVLA: Generalizable and Efficient Embodied Intention Reasoning for Human�Robot Interaction
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.07778v1
- PDF: https://arxiv.org/pdf/2510.07778v1

## Abstract-backed summary

Vision-Language-Action (VLA) models leverage pretrained vision-language models (VLMs) to couple
perception with robotic control, offering a promising path toward general-purpose embodied
intelligence. However, current SOTA VLAs are primarily pretrained on multimodal tasks with limited
relevance to embodied scenarios, and then finetuned to map explicit instructions to actions.
Consequently, due to the lack of reasoning-intensive pretraining and reasoning-guided manipulation,
these models are unable to perform implicit human intention reasoning required for complex,
real-world interactions. To overcome these limitations, we propose \textbf{IntentionVLA}, a VLA
framework with a curriculum training paradigm and an efficient inference mechanism. Our proposed
method first leverages carefully designed reasoning data that combine intention inference, spatial
grounding, and compact embodied reasoning, endowing the model with both reasoning and perception
capabilities. In the following finetuning stage, IntentionVLA employs the compact reasoning outputs
as contextual guidance for action generation, enabling fast inference under indirect instructions.
Experimental results show that IntentionVLA substantially outperforms $π_0$, achieving 18\% higher
success rates with direct instructions and 28\% higher than ECoT under intention instructions. On
out-of-distribution intention tasks, IntentionVLA achieves over twice the success rate of all
baselines, and further enables zero-shot human-robot interaction with 40\% success rate. These
results highlight IntentionVLA as a promising paradigm for next-generation human-robot interaction
(HRI) systems.

## Key concepts

- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/robot-interaction|Robot Interaction]]

## Source note

- [[sources/0723 - IntentionVLA - Generalizable and Efficient Embodied Intention Reasoning for Human�Robot Interaction]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yandu Chen, Kefan Gu, Yuqing Wen, Yucheng Zhao, Tiancai Wang, Liqiang Nie

