---
doc_type: short
full_text: sources/0815 - Drainage - A Unifying Framework for Addressing Class Uncertainty.md
---

# 0815. Drainage: A Unifying Framework for Addressing Class Uncertainty

**Source type:** CVPR 2026 accepted paper
**Paper title:** Drainage: A Unifying Framework for Addressing Class Uncertainty
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Taha_Drainage_A_Unifying_Framework_for_Addressing_Class_Uncertainty_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Taha_Drainage_A_Unifying_Framework_for_Addressing_Class_Uncertainty_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern deep learning faces significant challenges with noisy labels, class ambiguity, as well as the
need to robustly reject out-of-distribution or corrupted samples. In this work, we propose a unified
framework based on the concept of a "drainage node" which we add at the output of the network. The
node serves to reallocate probability mass toward uncertainty, while preserving desirable properties
such as end-to-end training and differentiability. This mechanism provides a natural escape route
for highly ambiguous, anomalous, or noisy samples, particularly relevant for instance-dependent and
asymmetric label noise. In systematic experiments involving the addition of varying proportions of
instance-dependent noise or asymmetric noise to CIFAR-10/100 labels, our drainage formulation
achieves an accuracy increase of up to 10% over existing approaches in the high-noise regime. Our
results on real-world datasets, such as mini-WebVision, mini-ImageNet and Clothing-1M, match or
surpass existing state-of-the-art methods. Qualitative analysis reveals a denoising effect, where
the drainage neuron consistently absorbs corrupt, mislabeled, or outlier data, leading to more
stable decision boundaries. Furthermore, our drainage formulation enables applications well beyond
classification, with immediate benefits for web-scale, semi-supervised dataset cleaning, and
open-set applications.

## Key concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/open-world-learning|Open-World Learning]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]

## Source note

- [[sources/0815 - Drainage - A Unifying Framework for Addressing Class Uncertainty]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Taha, Yasser, Montavon, Grégoire, Körber, Nils

