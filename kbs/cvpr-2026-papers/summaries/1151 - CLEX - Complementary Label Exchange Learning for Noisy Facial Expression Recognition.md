---
doc_type: short
full_text: sources/1151 - CLEX - Complementary Label Exchange Learning for Noisy Facial Expression Recognition.md
---

# 1151. CLEX: Complementary Label Exchange Learning for Noisy Facial Expression Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** CLEX: Complementary Label Exchange Learning for Noisy Facial Expression Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_CLEX_Complementary_Label_Exchange_Learning_for_Noisy_Facial_Expression_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_CLEX_Complementary_Label_Exchange_Learning_for_Noisy_Facial_Expression_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

Facial expression recognition (FER) in the wild is severely hampered by label noise and annotation
ambiguity. Existing methods, including sample selection, label ensembling, and consistency
regularization, primarily rely on ordinary label supervision and offer limited control over
non-target predictions, leading to spurious activations and overfitting to noisy labels. To address
this limitation, we propose a novel learning framework, named Complementary Label Exchange Learning
(CLEX), to enhance robustness by exchanging knowledge from non-target predictions across augmented
views. Specifically, CLEX comprises three synergistic components. First, Stochastic Non-Target Logit
Exchange randomly swaps a subset of non-target logits between original and augmented views to couple
error-prone predictions, creating robust consistency constraints. Second, Scale-Invariant Logit
Normalization eliminates magnitude artifacts through Lp-norm normalization, ensuring that
regularization operates over geometrically meaningful directions rather than being dominated by
arbitrary scales. Third, Complementary Suppression Loss selectively penalizes spurious activations
over a randomly retained subset of non-target classes, avoiding the uniform shrinkage that hampers
discriminative learning. To further stabilize training, we incorporate attention consistency
regularization that enforces spatial alignment between augmented views, while retaining auxiliary
cross-entropy to preserve semantic localization capability. Extensive experiments across multiple
benchmark FER datasets (RAF-DB, FERPlus, and AffectNet) demonstrate that CLEX consistently
outperforms existing robust FER learning approaches.

## Key concepts

- [[concepts/talking-head-synthesis|Talking Head Synthesis]]

## Source note

- [[sources/1151 - CLEX - Complementary Label Exchange Learning for Noisy Facial Expression Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Lin, Liu, Fang, Xing, Xiaofen, Guo, Kailing, Xu, Xiangmin

