---
doc_type: short
full_text: sources/3177 - Learning Forgery-Aware Lip Representations Without Forgery Priors.md
---

# 3177. Learning Forgery-Aware Lip Representations Without Forgery Priors

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Forgery-Aware Lip Representations Without Forgery Priors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Learning_Forgery-Aware_Lip_Representations_Without_Forgery_Priors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Learning_Forgery-Aware_Lip_Representations_Without_Forgery_Priors_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual Speaker Authentication (VSA) verifies identity by analyzing lip dynamics during prompted
speech, offering enhanced privacy compared to full-face methods while maintaining discriminability
for high-security applications. However, recent advances in talking face generation (TFG) have
enabled realistic forgeries that closely mimic lip dynamics in sync with speech, posing severe
threats to VSA systems. Prevailing defenses rely heavily on supervised classifiers trained on known
forgeries via empirical risk minimization, resulting in poor generalization to unseen attacks,
dependency on continuously updated fake data, and complete failure in the absence of effective
forgery priors. In this paper, we revisit the design of forgery detectors and argue that
over-reliance on fake priors hinders the exploitation of rich authenticity signals inherently
present in real videos. We propose a novel detector trained exclusively on authentic data, learning
forgery-aware representations through three key components: (1) lightweight modules that capture
forgery-indicative statistics from real videos; (2) an asymmetric contrastive objective that
compacts real samples while repelling potential forgeries in representation space; and (3) a
theoretically grounded regularizer that shapes real representations into a tractable, isotropic
Gaussian. To support rigorous evaluation, we introduce a benchmark suite spanning diverse TFG
forgeries. Across eight modern forgery attacks and ten state-of-the-art (SOTA) detectors, our method
achieves over a 10% reduction in error rates while preserving identity-verification capability with
minimal overhead, and demonstrates consistent gains on datasets that better emulate real-world
scenarios.

## Key concepts

- [[concepts/talking-face-generation|Talking Face Generation]]
- [[concepts/talking-head-generation|Talking Head Generation]]
- [[concepts/talking-head-synthesis|Talking Head Synthesis]]

## Source note

- [[sources/3177 - Learning Forgery-Aware Lip Representations Without Forgery Priors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Bofan, Zhu, Hongyu, He, Yi, Liang, Sichu, Wang, Shi-Lin

