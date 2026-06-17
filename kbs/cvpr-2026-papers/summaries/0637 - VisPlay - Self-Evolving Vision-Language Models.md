---
doc_type: short
full_text: sources/0637 - VisPlay - Self-Evolving Vision-Language Models.md
---

# 0637. VisPlay: Self-Evolving Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** VisPlay: Self-Evolving Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_VisPlay_Self-Evolving_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_VisPlay_Self-Evolving_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Reinforcement learning (RL) provides a principled framework for improving vision-language models
(VLMs) on complex reasoning tasks. However, existing RL approaches often depend on human-annotated
labels or task-specific heuristics to define verifiable rewards--both costly and limited in
scalability. We introduce VisPlay, a self-evolving RL framework that enables VLMs to autonomously
improve their reasoning capabilities from massive unlabeled image data. Starting from a single base
VLM, VisPlay assigns the model into two interacting roles: an Image-Conditioned Questioner that
formulates challenging yet answerable visual questions, and a Multimodal Reasoner that generates
silver responses. These roles are jointly trained using Group Relative Policy Optimization (GRPO),
which uses diversity and difficulty rewards to balance the difficulty of generated questions with
the quality of silver answers. VisPlay scales efficiently across two model families. Trained on
Qwen2.5-VL and MiMo-VL, VisPlay achieves consistent improvements in visual reasoning, compositional
generalization, and hallucination reduction across eight benchmarks including MM-Vet and MMMU, and
establishes a scalable path toward self-evolving multimodal intelligence.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0637 - VisPlay - Self-Evolving Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Yicheng, Huang, Chengsong, Li, Zongxia, Huang, Jiaxin, Yang, Yonghui

