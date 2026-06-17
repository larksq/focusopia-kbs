---
doc_type: short
full_text: sources/2392 - HiDRA - Hierarchical Degradation Representation and Adaptation with Generative Priors for Enhancing Infrared Vision.md
---

# 2392. HiDRA: Hierarchical Degradation Representation and Adaptation with Generative Priors for Enhancing Infrared Vision

**Source type:** CVPR 2026 accepted paper
**Paper title:** HiDRA: Hierarchical Degradation Representation and Adaptation with Generative Priors for Enhancing Infrared Vision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_HiDRA_Hierarchical_Degradation_Representation_and_Adaptation_with_Generative_Priors_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_HiDRA_Hierarchical_Degradation_Representation_and_Adaptation_with_Generative_Priors_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Thermal infrared (TIR) imaging enables robust perception in adverse conditions. However, it often
suffers from complex degradations (e.g., fixed-pattern noise and low-resolution) due to sensor
limitations and environmental dynamics. Existing methods, whether traditional or learning-based,
easily fail under composite and varying degradation. Pre-trained generative models showcase powerful
capabilities for alleviating degradations but lack effective tools to adapt visible generative
priors to TIR-specific characteristics. To overcome these challenges, we propose a Hierarchical
Degradation Representation and Adaptation (HiDRA) framework to decompose the enhancement procedure
into degradation representation estimation and generative model fine-tuning. The degradation
representation estimation aims to disentangle TIR degradation patterns, which then guide the
parameter adaptation for thermal image enhancement. Additionally, we introduce a hierarchical
adaptation solution that aggregates learning across varying degradation levels, further improving
robustness under various scenarios. Experiments across diverse types and degrees demonstrate the
robustness of our approach and further validate its effectiveness on downstream tasks. Code is
available at https://github.com/Zihang-Chen/HiDRA.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/thermal-imaging|Thermal Imaging]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2392 - HiDRA - Hierarchical Degradation Representation and Adaptation with Generative Priors for Enhancing Infrared Vision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Zihang, Liu, Zhu, Yan, Changbo, Liu, Jinyuan, Liu, Risheng

