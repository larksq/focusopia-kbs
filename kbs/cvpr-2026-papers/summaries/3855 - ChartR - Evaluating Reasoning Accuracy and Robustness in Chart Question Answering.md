---
doc_type: short
full_text: sources/3855 - ChartR - Evaluating Reasoning Accuracy and Robustness in Chart Question Answering.md
---

# 3855. ChartR: Evaluating Reasoning Accuracy and Robustness in Chart Question Answering

**Source type:** CVPR 2026 accepted paper
**Paper title:** ChartR: Evaluating Reasoning Accuracy and Robustness in Chart Question Answering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_ChartR_Evaluating_Reasoning_Accuracy_and_Robustness_in_Chart_Question_Answering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_ChartR_Evaluating_Reasoning_Accuracy_and_Robustness_in_Chart_Question_Answering_CVPR_2026_paper.pdf

## Abstract-backed summary

Chart Question Answering (CQA) benchmarks are critical for evaluating Multimodal Large Language
Models (MLLMs) on visual data reasoning. Existing benchmarks focus mainly on final-answer
correctness, ignoring intermediate reasoning steps and the propagation of errors in multi-step
processes. To address this, we introduce ChartR, a benchmark designed to assess both the accuracy
and robustness of reasoning in chart-understanding tasks. Each question is decomposed into 4-10
sub-questions covering key reasoning types, and each chart includes four visually perturbed variants
(blurred, noise-added, watermark-added, annotation-removed) to systematically evaluate robustness.
ChartR contains 200 base charts, 800 variants, 1,652 questions, and 8,260 image-question pairs. We
further propose a comprehensive evaluation framework with eight metrics that evaluate
reasoning-chain accuracy, robustness under visual perturbations, and enable analysis of potential
error propagation patterns. Experiments on twelve MLLMs, including general-purpose and
chart-specialized models, reveal low reasoning reliability, early-step errors that may propagate,
value extraction as the primary bottleneck, and sharp performance drops under perturbations,
highlighting reliance on textual cues over true visual understanding.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/chart-understanding|Chart Understanding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/3855 - ChartR - Evaluating Reasoning Accuracy and Robustness in Chart Question Answering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Xiaojun, Luo, Sixiao, Liu, Ziqi, Yang, Min, Zhang, Qin, Zhang, Liang-Jie

