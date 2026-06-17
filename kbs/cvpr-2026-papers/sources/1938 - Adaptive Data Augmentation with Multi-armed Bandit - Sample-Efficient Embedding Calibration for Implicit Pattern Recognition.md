---
doc_type: source
venue: CVPR 2026
paper_index: 1938
---

# 1938. Adaptive Data Augmentation with Multi-armed Bandit: Sample-Efficient Embedding Calibration for Implicit Pattern Recognition

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Adaptive_Data_Augmentation_with_Multi-armed_Bandit_Sample-Efficient_Embedding_Calibration_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Adaptive_Data_Augmentation_with_Multi-armed_Bandit_Sample-Efficient_Embedding_Calibration_for_CVPR_2026_paper.pdf
- Authors: Tang, Minxue, Yu, Yangyang, Ding, Aolin, Pouyan, Maziyar Baran, Belkhouja, Taha, Bao, Yujia
- Local PDF: not downloaded

## Linked summary

- [[summaries/1938 - Adaptive Data Augmentation with Multi-armed Bandit - Sample-Efficient Embedding Calibration for Implicit Pattern Recognition]]

## Concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Recognizing visual and textual patterns is essential in many real-world applications of modern AI.
However, tackling long-tail pattern recognition tasks remains challenging for current pre-trained
foundation models such as LLMs and VLMs. While finetuning pre-trained models can improve accuracy in
recognizing such implicit patterns, it is usually infeasible due to a lack of training data and high
computational overhead. In this paper, we propose ADAMAB, an efficient embedding calibration
framework for few-shot pattern recognition. To maximally reduce the computational costs, ADAMAB
trains embedder-agnostic light-weight calibrators on top of fixed embedding models without accessing
their parameters. To mitigate the need for large-scale training data, we introduce an adaptive data
augmentation strategy based on the Multi-Armed Bandit (MAB) mechanism. With a modified upper
confidence bound algorithm, ADAMAB diminishes the gradient shifting and offers theoretically
guaranteed convergence in few-shot training. Our multi-modal experiments justify the superior
performance of ADAMAB, with up to 40% accuracy improvement when training with less than 5 initial
data samples of each class.

