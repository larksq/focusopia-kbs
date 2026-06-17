---
doc_type: short
full_text: sources/3937 - SubspaceAD - Training-Free Few-Shot Anomaly Detection via Subspace Modeling.md
---

# 3937. SubspaceAD: Training-Free Few-Shot Anomaly Detection via Subspace Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** SubspaceAD: Training-Free Few-Shot Anomaly Detection via Subspace Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lendering_SubspaceAD_Training-Free_Few-Shot_Anomaly_Detection_via_Subspace_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lendering_SubspaceAD_Training-Free_Few-Shot_Anomaly_Detection_via_Subspace_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

Detecting visual anomalies in industrial inspection often requires training with only a few normal
images per category. Recent few-shot methods achieve strong results employing foundation-model
features, but typically rely on memory banks, auxiliary datasets, or multi-modal tuning of
vision-language models. We therefore question whether such complexity is necessary given the feature
representations of vision foundation models. To answer this question, we introduce SubspaceAD, a
training-free method, that operates in two simple stages. First, patch-level features are extracted
from a small set of normal images by a frozen DINOv2 backbone. Second, a Principal Component
Analysis (PCA) model is fit to these features to estimate the low-dimensional subspace of normal
variations. At inference, anomalies are detected via the reconstruction residual with respect to
this subspace, producing interpretable and statistically grounded anomaly scores. Despite its
simplicity, SubspaceAD achieves state-of-the-art performance across one-shot and few-shot settings
without training, prompt tuning, or memory banks. In the one-shot anomaly detection setting,
SubspaceAD achieves image-level and pixel-level AUROC of 98.0% and 97.6% on the MVTec-AD dataset,
and 93.3% and 98.3% on the VisA dataset, respectively, surpassing prior state-of-the-art results.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/3937 - SubspaceAD - Training-Free Few-Shot Anomaly Detection via Subspace Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lendering, Camile, Akdag, Erkut, Bondarau, Egor

