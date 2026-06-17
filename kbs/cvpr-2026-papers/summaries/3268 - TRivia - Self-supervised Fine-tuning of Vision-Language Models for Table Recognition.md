---
doc_type: short
full_text: sources/3268 - TRivia - Self-supervised Fine-tuning of Vision-Language Models for Table Recognition.md
---

# 3268. TRivia: Self-supervised Fine-tuning of Vision-Language Models for Table Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** TRivia: Self-supervised Fine-tuning of Vision-Language Models for Table Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_TRivia_Self-supervised_Fine-tuning_of_Vision-Language_Models_for_Table_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_TRivia_Self-supervised_Fine-tuning_of_Vision-Language_Models_for_Table_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

Table recognition (TR) aims to transform table images into semi-structured representations such as
HTML or Markdown.As a core component of document parsing, TR has long relied on supervised learning,
with recent efforts dominated by fine-tuning vision-language models (VLMs) using labeled data.While
VLMs have brought TR to the next level, pushing performance further demands large-scale labeled data
that is costly to obtain.Consequently, although proprietary models have continuously pushed the
performance boundary, open-source models, often trained with limited resources and, in practice, the
only viable option for many due to privacy regulations, still lag far behind.To bridge this gap, we
introduce TRivia, a self-supervised fine-tuning method that enables pretrained VLMs to learn TR
directly from unlabeled table images in the wild. Built upon Group Relative Policy Optimization,
TRivia automatically identifies unlabeled samples that most effectively facilitate learning and
eliminates the need for human annotations through a question-answering-based reward mechanism. An
attention-guided module generates diverse questions for each table image, and the ability to
interpret the recognition results and answer them correctly provides feedback to optimize the TR
model.This closed-loop process allows the TR model to autonomously learn to recognize, structure,
and reason over tables without labeled data. Leveraging this pipeline, we present TRivia-3B, an
open-sourced, compact, and state-of-the-art TR model that surpasses existing systems (e.g., Gemini
2.5 Pro, MinerU2.5) on three popular benchmarks.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3268 - TRivia - Self-supervised Fine-tuning of Vision-Language Models for Table Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Junyuan, Wang, Bin, Zhang, Qintong, Wu, Fan, Wen, Zichen, Lu, Jialin, Shan, Junjie, Zhao, Ziqi, Yang, Shuya, Wang, Ziling, Miao, Ziyang, Zhong, Huaping, Zang, Yuhang, Dong, Xiaoyi, Chow, Ka-Ho, He, Conghui

