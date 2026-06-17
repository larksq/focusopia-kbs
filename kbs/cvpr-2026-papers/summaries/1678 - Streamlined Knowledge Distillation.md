---
doc_type: short
full_text: sources/1678 - Streamlined Knowledge Distillation.md
---

# 1678. Streamlined Knowledge Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Streamlined Knowledge Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jeong_Streamlined_Knowledge_Distillation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jeong_Streamlined_Knowledge_Distillation_CVPR_2026_paper.pdf

## Abstract-backed summary

Logit-based Knowledge Distillation (KD) has emerged as a lightweight alternative to feature-based
KD. Recent logit-based methods often rely on multi-knowledge alignment and relational modeling.
These methods are often inefficient due to redundant objectives, suboptimal transformations, and
poorly designed loss functions. Motivated by these issues, we propose Streamlined Knowledge
Distillation (SKD), a simple yet effective logit-based method that transfers only two essential
forms of knowledge without requiring additional alignment or relational modeling. Specifically, SKD
transfers instance-wise knowledge via Kullback-Leibler divergence and direction-wise knowledge by
aligning the Gramian matrix of normalized logits. For the latter, we introduce a Mahalanobis
distance-based direction-wise loss stabilized through Tikhonov regularization and Cholesky
decomposition. This direction-wise loss accounts for variance and correlation in the output space
and, as we formally show, is equivalent to the L2-norm in a covariance-whitened space. Extensive
experiments demonstrate that SKD consistently outperforms existing logit-based methods and even
surpasses feature-based methods, despite its simpler design. Code is available at
https://github.com/HyunJunSik/StreamLined.

## Key concepts

- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/1678 - Streamlined Knowledge Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jeong, Hyeon-Jin, Lee, Han-Jin, Choi, Seok-Hwan

