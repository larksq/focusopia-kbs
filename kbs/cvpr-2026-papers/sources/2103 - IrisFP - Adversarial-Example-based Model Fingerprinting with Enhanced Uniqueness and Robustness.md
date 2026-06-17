---
doc_type: source
venue: CVPR 2026
paper_index: 2103
---

# 2103. IrisFP: Adversarial-Example-based Model Fingerprinting with Enhanced Uniqueness and Robustness

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Geng_IrisFP_Adversarial-Example-based_Model_Fingerprinting_with_Enhanced_Uniqueness_and_Robustness_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Geng_IrisFP_Adversarial-Example-based_Model_Fingerprinting_with_Enhanced_Uniqueness_and_Robustness_CVPR_2026_paper.pdf
- Authors: Geng, Ziye, Yang, Guang, Chen, Yihang, Luo, Changqing
- Local PDF: not downloaded

## Linked summary

- [[summaries/2103 - IrisFP - Adversarial-Example-based Model Fingerprinting with Enhanced Uniqueness and Robustness]]

## Concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/generative-model-attribution|Generative Model Attribution]]

## Abstract

We propose IrisFP, a novel adversarial-example-based model fingerprinting framework that enhances
both uniqueness and robustness by leveraging multi-boundary characteristics, multi-sample behaviors,
and fingerprint discriminative power assessment to generate composite-sample fingerprints. Three key
innovations make IrisFP outstanding: 1) It positions fingerprints near the intersection of all
decision boundaries--unlike prior methods that target a single boundary--thus increasing the
prediction margin without placing fingerprints deep inside target class regions, enhancing both
robustness and uniqueness; 2) It constructs composite-sample fingerprints, each comprising multiple
samples close to the multi-boundary intersection, to exploit collective behavior patterns and
further boost uniqueness; and 3) It assesses the discriminative power of generated fingerprints
using statistical separability metrics developed based on two reference model sets respectively for
pirated and independently-trained models, and assigns fingerprint-specific thresholds to retained
fingerprints. Extensive experiments show that IrisFP consistently outperforms state-of-the-art
methods, achieving reliable ownership verification by enhancing both robustness and uniqueness.

