---
doc_type: short
full_text: sources/0474 - PAF - Perturbation-Aware Filtering for Open-Set Semi-Supervised Learning.md
---

# 0474. PAF: Perturbation-Aware Filtering for Open-Set Semi-Supervised Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** PAF: Perturbation-Aware Filtering for Open-Set Semi-Supervised Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_PAF_Perturbation-Aware_Filtering_for_Open-Set_Semi-Supervised_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_PAF_Perturbation-Aware_Filtering_for_Open-Set_Semi-Supervised_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-set semi-supervised learning (OSSL) has achieved notable progress in exploiting unlabeled data,
yet most existing methods overlook the distinct sensitivities of in-distribution (ID) and
out-of-distribution (OOD) samples to semantic-preserving perturbations, resulting in suboptimal
model performance. To address this limitation, we propose Perturbation-Aware Filtering (PAF), which
leverages the behavioral difference between ID and OOD samples under perturbations and extends it
into a representation-level signal for reliable OOD filtering. Specifically, PAF identifies OOD
samples by measuring the representation instability under semantic-preserving perturbations. We then
integrate PAF into a carefully designed two-stage training framework, allowing the model to exploit
abundant unlabeled data in the first stage and gradually adapt to the open-set setting with limited
labels in the second stage. Extensive experimental results on widely-used OSSL benchmarks
demonstrate that our proposed PAF approach achieves superior performance compared to
state-of-the-art (SOTA) OSSL methods. Our code is available at
https://github.com/njustkmg/CVPR26-PAF.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/open-world-learning|Open-World Learning]]
- [[concepts/open-world-recognition|Open-World Recognition]]

## Source note

- [[sources/0474 - PAF - Perturbation-Aware Filtering for Open-Set Semi-Supervised Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Yinan, Jiang, Qing-Yuan

