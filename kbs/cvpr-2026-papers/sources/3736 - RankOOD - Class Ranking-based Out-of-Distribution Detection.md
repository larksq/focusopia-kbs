---
doc_type: source
venue: CVPR 2026
paper_index: 3736
---

# 3736. RankOOD - Class Ranking-based Out-of-Distribution Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Denipitiyage_RankOOD_-_Class_Ranking-based_Out-of-Distribution_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Denipitiyage_RankOOD_-_Class_Ranking-based_Out-of-Distribution_Detection_CVPR_2026_paper.pdf
- Authors: Denipitiyage, Dishanika, Karunanayake, Naveen, Seneviratne, Suranga, Chawla, Sanjay
- Local PDF: not downloaded

## Linked summary

- [[summaries/3736 - RankOOD - Class Ranking-based Out-of-Distribution Detection]]

## Concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]
- [[concepts/preference-optimization|Preference Optimization]]

## Abstract

We propose RankOOD, a rank-based Out-of-Distribution (OOD) detection approach based on training a
model with the Placket-Luce loss, which is now extensively used for preference alignment tasks in
foundational models. Our approach is based on the insight that with a deep learning model trained
using the Cross Entropy Loss, in-distribution (ID) class prediction induces a ranking pattern for
each ID class prediction. The RankOOD framework formalizes the insight by first extracting a rank
list for each class using an initial classifier and then uses another round of training with the
Plackett-Luce loss, where the class rank, a fixed permutation for each class, is the predicted
variable. An OOD example may get assigned with high probability to an ID example, but the
probability of it respecting the ranking classification is likely to be small. RankOOD, achieves
SOTA performance on the near-ODD TinyImageNet evaluation benchmark, reducing FPR95 by 4.3%.

