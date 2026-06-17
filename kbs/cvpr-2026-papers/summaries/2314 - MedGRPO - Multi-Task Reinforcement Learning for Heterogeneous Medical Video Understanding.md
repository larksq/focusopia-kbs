---
doc_type: short
full_text: sources/2314 - MedGRPO - Multi-Task Reinforcement Learning for Heterogeneous Medical Video Understanding.md
---

# 2314. MedGRPO: Multi-Task Reinforcement Learning for Heterogeneous Medical Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** MedGRPO: Multi-Task Reinforcement Learning for Heterogeneous Medical Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Su_MedGRPO_Multi-Task_Reinforcement_Learning_for_Heterogeneous_Medical_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Su_MedGRPO_Multi-Task_Reinforcement_Learning_for_Heterogeneous_Medical_Video_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Large vision-language models struggle with medical video understanding, where spatial precision,
temporal reasoning, and clinical semantics are critical. To address this, we first introduce
MedVidBench, a large-scale benchmark of 531,850 video-instruction pairs across 8 medical sources
spanning video, segment, and frame-level tasks, curated through a rigorous quality assurance
pipeline with expert-guided prompting and dual-model validation. While supervised fine-tuning on
MedVidBench yields noticeable gains, standard Reinforcement Learning (RL) fails due to imbalanced
reward scales across datasets, which destabilizes optimization and leads to training collapse. To
overcome this, we introduce MedGRPO, a novel RL framework for balanced multi-dataset training with
two key innovations: (1) cross-dataset reward normalization that maps each dataset's median
performance to a common reward value, ensuring fair optimization regardless of difficulty, and (2) a
medical LLM judge that evaluates caption quality on five clinical dimensions through comparative
similarity scoring. Supervised fine-tuning Qwen2.5-VL-7B on MedVidBench substantially outperforms
GPT-4.1 and Gemini-2.5-Flash across all tasks, demonstrating MedVidBench's efficacy, while our
MedGRPO framework further improves upon the SFT baseline across grounding and captioning tasks. Our
work establishes a foundational benchmark and robust training methodology for advancing
vision-language models in medical domains.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2314 - MedGRPO - Multi-Task Reinforcement Learning for Heterogeneous Medical Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Su, Yuhao, Choudhuri, Anwesa, Gao, Zhongpai, Planche, Benjamin, Nguyen, Van Nguyen, Zheng, Meng, Shen, Yuhan, Innanje, Arun, Chen, Terrence, Elhamifar, Ehsan, Wu, Ziyan

