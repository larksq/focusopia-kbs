---
doc_type: short
full_text: sources/0606 - Frequency Switching Mechanism for Parameter-Efficient Multi-Task Learning.md
---

# 0606. Frequency Switching Mechanism for Parameter-Efficient Multi-Task Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Frequency Switching Mechanism for Parameter-Efficient Multi-Task Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Frequency_Switching_Mechanism_for_Parameter-Efficient_Multi-Task_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Frequency_Switching_Mechanism_for_Parameter-Efficient_Multi-Task_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-task learning (MTL) aims to enable a single model to solve multiple tasks efficiently;
however, current parameter-efficient fine-tuning (PEFT) methods remain largely limited to
single-task adaptation. We introduce Free Sinewich, a parameter-efficient multi-task learning
framework that enables near-zero-cost weight modulation via frequency switching (Free).
Specifically, a Sine-AWB (Sinewich) layer combines low-rank factors and convolutional priors into a
single kernel, which is then modulated elementwise by a sinusoidal transformation to produce
task-specialized weights. A lightweight Clock Net is introduced to produce bounded frequencies that
stabilize this modulation during training. Theoretically, sine modulation enhances the rank of
low-rank adapters, while frequency separation decorrelates the weights of different tasks. On dense
prediction benchmarks, Free Sinewich achieves state-of-the-art performance-efficiency trade-offs
(e.g., up to +5.39% improvement over single-task fine-tuning with only 6.53M trainable parameters),
offering a compact and scalable paradigm based on frequency-based parameter sharing.

## Key concepts

- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Source note

- [[sources/0606 - Frequency Switching Mechanism for Parameter-Efficient Multi-Task Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Shih-Wen, Chen, Yen-Chang, Chu, Wei-Ta, Yang, Fu-En, Wang, Yu-Chiang Frank

