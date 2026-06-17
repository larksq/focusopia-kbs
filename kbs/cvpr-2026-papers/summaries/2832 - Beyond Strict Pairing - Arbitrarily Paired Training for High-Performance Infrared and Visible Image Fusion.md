---
doc_type: short
full_text: sources/2832 - Beyond Strict Pairing - Arbitrarily Paired Training for High-Performance Infrared and Visible Image Fusion.md
---

# 2832. Beyond Strict Pairing: Arbitrarily Paired Training for High-Performance Infrared and Visible Image Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Strict Pairing: Arbitrarily Paired Training for High-Performance Infrared and Visible Image Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_Beyond_Strict_Pairing_Arbitrarily_Paired_Training_for_High-Performance_Infrared_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_Beyond_Strict_Pairing_Arbitrarily_Paired_Training_for_High-Performance_Infrared_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Infrared and visible image fusion (IVIF) aims to synthesise complementary information from the two
source modalities while preserving natural textures and salient thermal signatures simultaneously.
Existing solutions predominantly rely on extensive sets of rigidly aligned image pairs for training.
However, acquiring such data is often impractical due to the costly and labour-intensive alignment
process. Besides, maintaining a rigid pairing setting during training restricts the volume of
cross-modal relationships, thereby limiting the generalisation performance. To this end, this work
challenges the necessity of Strictly Paired Training Paradigm (SPTP) by systematically investigating
UnPaired and Arbitrarily Paired Training Paradigms (UPTP and APTP) for high-performance IVIF. We
establish a theoretical objective of APTP, reflecting the complementary nature between UPTP and
SPTP. More importantly, we develop a practical framework capable of significantly enriching
cross-modal relationships even with severely limited and unaligned training data. To validate our
propositions, three end-to-end lightweight baselines, alongside a set of innovative loss functions,
are designed to cover three classic frameworks (CNN, Transformer, GAN). Comprehensive experiments
demonstrate that the proposed APTP and UPTP are feasible and capable of training models on a
severely limited and content-inconsistent infrared and visible dataset, achieving performance
comparable to that of a dataset 100xlarger in SPTP. This finding fundamentally alleviates the cost
and difficulty of data collection while enhancing model robustness from the data perspective,
delivering a feasible solution for IVIF studies.

## Key concepts

- [[concepts/image-fusion|Image Fusion]]
- [[concepts/infrared-visible-image-fusion|Infrared-Visible Image Fusion]]
- [[concepts/thermal-imaging|Thermal Imaging]]

## Source note

- [[sources/2832 - Beyond Strict Pairing - Arbitrarily Paired Training for High-Performance Infrared and Visible Image Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Deng, Yanglin, Xu, Tianyang, Cheng, Chunyang, Li, Hui, Wu, Xiaojun, Kittler, Josef

