---
doc_type: short
full_text: sources/0351 - Revisiting Unknowns - Towards Effective and Efficient Open-Set Active Learning.md
---

# 0351. Revisiting Unknowns: Towards Effective and Efficient Open-Set Active Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Revisiting Unknowns: Towards Effective and Efficient Open-Set Active Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zong_Revisiting_Unknowns_Towards_Effective_and_Efficient_Open-Set_Active_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zong_Revisiting_Unknowns_Towards_Effective_and_Efficient_Open-Set_Active_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-set active learning (OSAL) aims to identify informative samples for annotation when unlabeled
data may contain previously unseen classes--a common challenge in safety-critical and open-world
scenarios. Existing approaches typically rely on separately trained open-set detectors, introducing
substantial training overhead and overlooking the supervisory value of labeled unknowns for
improving known-class learning. In this paper, we propose E^2OAL (Effective and Efficient Open-set
Active Learning), a unified and detector-free framework that fully exploits labeled unknowns for
both stronger supervision and more reliable querying. E^2OAL first uncovers the latent class
structure of unknowns through label-guided clustering in a frozen contrastively pre-trained feature
space, optimized by a structure-aware F1-product objective. To leverage labeled unknowns, it employs
a Dirichlet-calibrated auxiliary head that jointly models known and unknown categories, improving
both confidence calibration and known-class discrimination. Building on this, a logit-margin purity
score estimates the likelihood of known classes to construct a high-purity candidate pool, while an
OSAL-specific informativeness metric prioritizes partially ambiguous yet reliable samples. These
components together form a flexible two-stage query strategy with adaptive precision control and
minimal hyperparameter sensitivity. Extensive experiments across multiple OSAL benchmarks
demonstrate that E^2OAL consistently surpasses state-of-the-art methods in accuracy, efficiency, and
query precision, highlighting its effectiveness and practicality for real-world applications. The
code is available at github.com/chenchenzong/E2OAL.

## Key concepts

- [[concepts/open-world-learning|Open-World Learning]]
- [[concepts/open-world-recognition|Open-World Recognition]]

## Source note

- [[sources/0351 - Revisiting Unknowns - Towards Effective and Efficient Open-Set Active Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zong, Chen-Chen, Chi, Yu-Qi, Wang, Xie-Yang, Cui, Yan, Huang, Sheng-Jun

