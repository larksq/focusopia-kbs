---
doc_type: short
full_text: sources/3736 - RankOOD - Class Ranking-based Out-of-Distribution Detection.md
---

# 3736. RankOOD - Class Ranking-based Out-of-Distribution Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** RankOOD - Class Ranking-based Out-of-Distribution Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Denipitiyage_RankOOD_-_Class_Ranking-based_Out-of-Distribution_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Denipitiyage_RankOOD_-_Class_Ranking-based_Out-of-Distribution_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/3736 - RankOOD - Class Ranking-based Out-of-Distribution Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Denipitiyage, Dishanika, Karunanayake, Naveen, Seneviratne, Suranga, Chawla, Sanjay

