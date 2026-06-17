---
doc_type: short
full_text: sources/0778 - OmniVTG - A Large-Scale Dataset and Training Paradigm for Open-World Video Temporal Grounding.md
---

# 0778. OmniVTG: A Large-Scale Dataset and Training Paradigm for Open-World Video Temporal Grounding

**Source type:** CVPR 2026 accepted paper
**Paper title:** OmniVTG: A Large-Scale Dataset and Training Paradigm for Open-World Video Temporal Grounding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_OmniVTG_A_Large-Scale_Dataset_and_Training_Paradigm_for_Open-World_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_OmniVTG_A_Large-Scale_Dataset_and_Training_Paradigm_for_Open-World_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Video Temporal Grounding (VTG), the task of localizing video segments from text queries, struggles
in open-world settings due to limited dataset scale and semantic diversity, causing performance gaps
between common and rare concepts. To overcome these limitations, we introduce OmniVTG, a new
large-scale dataset for open-world VTG, coupled with a Self-Correction Chain-of-Thought (CoT)
training paradigm designed to enhance the grounding capabilities of Multimodal Large Language Models
(MLLMs). Our OmniVTG is constructed via a novel Semantic Coverage Iterative Expansion pipeline,
which first identifies gaps in the vocabulary of existing datasets and collects videos that are
highly likely to contain these target concepts. For high-quality annotation, we leverage the insight
that modern MLLMs excel at dense captioning more than direct grounding and design a caption-centric
data engine to prompt MLLMs to generate dense, timestamped descriptions. Beyond the dataset, we
observe that simple supervised finetuning (SFT) is insufficient, as a performance gap between rare
and common concepts still persists. We find that MLLMs' video understanding ability significantly
surpasses their direct grounding ability. Based on this, we propose a Self-Correction
Chain-of-Thought (CoT) training paradigm. We train the MLLM to first predict, then use its
understanding capabilities to reflect on and refine its own predictions. This capability is
instilled via a three-stage pipeline of SFT, CoT finetuning, and reinforcement learning. Extensive
experiments show our approach not only excels at open-world grounding in our OmniVTG dataset but
also achieves state-of-the-art zero-shot performance on four existing VTG benchmarks. Code is
available at https://github.com/oceanflowlab/OmniVTG.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/0778 - OmniVTG - A Large-Scale Dataset and Training Paradigm for Open-World Video Temporal Grounding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Minghang, Yin, Zihao, Yang, Yi, Peng, Yuxin, Liu, Yang

