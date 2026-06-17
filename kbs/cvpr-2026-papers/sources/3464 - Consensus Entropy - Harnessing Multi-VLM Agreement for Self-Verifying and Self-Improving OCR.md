---
doc_type: source
venue: CVPR 2026
paper_index: 3464
---

# 3464. Consensus Entropy: Harnessing Multi-VLM Agreement for Self-Verifying and Self-Improving OCR

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Consensus_Entropy_Harnessing_Multi-VLM_Agreement_for_Self-Verifying_and_Self-Improving_OCR_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Consensus_Entropy_Harnessing_Multi-VLM_Agreement_for_Self-Verifying_and_Self-Improving_OCR_CVPR_2026_paper.pdf
- Authors: Zhang, Yulong, Liang, Tianyi, Cui, Erfei, Wang, Guoqing, Guo, Xu, Li, Chenhui, Liu, Gongshen
- Local PDF: not downloaded

## Linked summary

- [[summaries/3464 - Consensus Entropy - Harnessing Multi-VLM Agreement for Self-Verifying and Self-Improving OCR]]

## Concepts

- [[concepts/document-understanding|Document Understanding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Optical Character Recognition (OCR) is fundamental to Vision-Language Models (VLMs) and high-quality
data generation for LLM training. Yet, despite progress in average OCR accuracy, state-of-the-art
VLMs still struggle with detecting sample-level errors and lack effective unsupervised quality
control.We introduce Consensus Entropy (CE), a training-free, model-agnostic metric that estimates
output reliability by measuring inter-model agreement entropy. The core insight is that correct
predictions converge in output space, while errors diverge. Based on CE, we develop CE-OCR, a
lightweight multi-model framework that verifies outputs by ensemble agreement, selects the best
outputs, and further improves efficiency through adaptive routing. Experiments demonstrate that CE
is robust for quality verification, improving F1 scores by 42.1% over VLM-as-Judge. CE-OCR achieves
consistent OCR gains, outperforming self-consistency and single-model baselines at the same cost.
Notably, CE requires no training or supervision, enabling plug-and-play integration.

