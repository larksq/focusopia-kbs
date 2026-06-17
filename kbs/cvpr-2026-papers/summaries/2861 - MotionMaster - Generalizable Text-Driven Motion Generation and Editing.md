---
doc_type: short
full_text: sources/2861 - MotionMaster - Generalizable Text-Driven Motion Generation and Editing.md
---

# 2861. MotionMaster: Generalizable Text-Driven Motion Generation and Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** MotionMaster: Generalizable Text-Driven Motion Generation and Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_MotionMaster_Generalizable_Text-Driven_Motion_Generation_and_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_MotionMaster_Generalizable_Text-Driven_Motion_Generation_and_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Synthesizing realistic human motion from natural language holds transformative potential for
animation, robotics, and virtual reality. Recent methods handle single-action sequences and simple
textual instructions, yet multi-action compositions and precise editing remain elusive due to
limited data diversity, inadequate representations, and fragmented pipelines. Critically, most
existing methods train motion generation models from scratch, failing to exploithe rich action
semantics and long-horizon reasoning already encoded in pretrained Multimodal Large Language Models
(MLLMs). Here we show that finetuning a pretrained MLLM with large-scale motion data yields strong
zero-shot generalization across diverse text-guided motion generation and editing tasks. We present
MotionMaster, a unified framework built on three components: MotionGB, a 10,000-hour dataset
expanded from 400 hours of verified motion capture via spatial-temporal augmentation; an FSQ-based
tokenizer that preserves both local joint accuracy and global trajectory coherence; and a finetuned
MLLM with motion and language tokens in a shared embedding space. MotionMaster outperforms prior
methods by 41.6% in multi-action semantic consistency and 20.8% in body-part composition. These
results demonstrate that pretraining knowledge from MLLMs transfers effectively to motion
understanding, opening a viable path toward general-purpose motion intelligence.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/2861 - MotionMaster - Generalizable Text-Driven Motion Generation and Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Nan, Li, Yunhao, Pang, Lexi, He, Zimo, Huang, Siyuan, Zhu, Yixin

