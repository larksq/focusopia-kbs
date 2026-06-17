---
doc_type: short
full_text: sources/3263 - $ - oslash$ Source Models Leak What They Shouldn't $ - nrightarrow$ - Unlearning Zero-Shot Transfer in Domain Adaptation Through Adversarial.md
---

# 3263. $\oslash$ Source Models Leak What They Shouldn't $\nrightarrow$: Unlearning Zero-Shot Transfer in Domain Adaptation Through Adversarial Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** $\oslash$ Source Models Leak What They Shouldn't $\nrightarrow$: Unlearning Zero-Shot Transfer in Domain Adaptation Through Adversarial Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Devalapally_oslash_Source_Models_Leak_What_They_Shouldnt_nrightarrow_Unlearning_Zero-Shot_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Devalapally_oslash_Source_Models_Leak_What_They_Shouldnt_nrightarrow_Unlearning_Zero-Shot_CVPR_2026_paper.pdf

## Abstract-backed summary

The increasing adaptation of vision models across domains, such as satellite imagery and medical
scans, has raised an emerging privacy risk: models may inadvertently retain and leak sensitive
source-domain specific information in the target domain. This creates a compelling use case for
machine unlearning to protect the privacy of sensitive source-domain data. Among adaptation
techniques, source-free domain adaptation (SFDA) calls for an urgent need for machine unlearning
(MU), where the source data itself is protected, yet the source model exposed during adaptation
encodes its influence. Our experiments reveal that existing SFDA methods exhibit strong zero-shot
performance on source-exclusive classes in the target domain, indicating they inadvertently leak
knowledge of these classes into the target domain, even when they are not represented in the target
data. We identify and address this risk by proposing an MU setting called SCADA-UL: Unlearning
Source-exclusive ClAsses in Domain Adaptation. Existing MU methods do not address this setting as
they are not designed to handle data distribution shifts. We propose a new unlearning method, where
an adversarially generated forget class sample is unlearned by the model during the domain
adaptation process using a novel rescaled labeling strategy and adversarial optimization.We also
extend our study to two variants: a continual version of this problem setting and to one where the
specific source classes to be forgotten may be unknown.Alongside theoretical interpretations, our
comprehensive empirical results show that our method consistently outperforms baselines in the
proposed setting while achieving retraining-level unlearning performance on benchmark datasets. Code
is available at https://github.com/D-Arnav/SCADA

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/3263 - $ - oslash$ Source Models Leak What They Shouldn't $ - nrightarrow$ - Unlearning Zero-Shot Transfer in Domain Adaptation Through Adversarial]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Devalapally, Arnav, Jain, Poornima, Srinivas, Kartik, Balasubramanian, Vineeth N.

