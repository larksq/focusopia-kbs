---
doc_type: source
venue: CVPR 2026
paper_index: 319
---

# 0319. HyCal: A Training-Free Prototype Calibration Method for Cross-Discipline Few-Shot Class-Incremental Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_HyCal_A_Training-Free_Prototype_Calibration_Method_for_Cross-Discipline_Few-Shot_Class-Incremental_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_HyCal_A_Training-Free_Prototype_Calibration_Method_for_Cross-Discipline_Few-Shot_Class-Incremental_CVPR_2026_paper.pdf
- Authors: Lee, Eunju, Kim, MiHyeon, Kwon, JuneHyoung, Lee, Yoonji, Kim, JiHyun, Jang, Soojin, Kim, YoungBin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0319 - HyCal - A Training-Free Prototype Calibration Method for Cross-Discipline Few-Shot Class-Incremental Learning]]

## Concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Pretrained Vision-Language Models (VLMs) like CLIP show promise in continual learning, but existing
Few-Shot Class-Incremental Learning (FSCIL) methods assume homogeneous domains and balanced data
distributions, limiting real-world applicability where data arises from heterogeneous disciplines
with imbalanced sample availability and varying visual complexity. We identify Domain Gravity, a
representational asymmetry where data imbalance across heterogeneous domains causes overrepresented
or low-entropy domains to disproportionately influence the embedding space, leading to prototype
drift and degraded performance on underrepresented or high-entropy domains. To address this, we
introduce Cross-Discipline Variable Few-Shot Class-Incremental Learning (XD-VSCIL), a benchmark
capturing real-world heterogeneity and imbalance where Domain Gravity naturally intensifies. We
propose Hybrid Prototype Calibration (HyCal), a training-free method combining cosine similarity and
Mahalanobis distance to capture complementary geometric properties--directional alignment and
covariance-aware magnitude--yielding stable prototypes under imbalanced heterogeneous conditions.
Operating on frozen CLIP embeddings, HyCal achieves consistent retention-adaptation improvements
while maintaining efficiency. Experiments show HyCal effectively mitigates Domain Gravity and
outperforms existing methods in imbalanced cross-domain incremental learning.

