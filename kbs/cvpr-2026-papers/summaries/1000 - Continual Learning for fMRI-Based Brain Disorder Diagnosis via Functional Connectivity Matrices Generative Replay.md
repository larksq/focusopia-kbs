---
doc_type: short
full_text: sources/1000 - Continual Learning for fMRI-Based Brain Disorder Diagnosis via Functional Connectivity Matrices Generative Replay.md
---

# 1000. Continual Learning for fMRI-Based Brain Disorder Diagnosis via Functional Connectivity Matrices Generative Replay

**Source type:** CVPR 2026 accepted paper
**Paper title:** Continual Learning for fMRI-Based Brain Disorder Diagnosis via Functional Connectivity Matrices Generative Replay
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Continual_Learning_for_fMRI-Based_Brain_Disorder_Diagnosis_via_Functional_Connectivity_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Continual_Learning_for_fMRI-Based_Brain_Disorder_Diagnosis_via_Functional_Connectivity_CVPR_2026_paper.pdf

## Abstract-backed summary

Functional magnetic resonance imaging (fMRI) is widely used for studying and diagnosing brain
disorders, with functional connectivity (FC) matrices providing powerful representations of
large-scale neural interactions. However, existing diagnostic models are trained either on a single
site or under full multi-site access, making them unsuitable for real-world scenarios where clinical
data arrive sequentially from different institutions. This results in limited generalization and
severe catastrophic forgetting.This paper presents the first continual learning framework
specifically designed for fMRI-based diagnosis across heterogeneous clinical sites. Our framework
introduces a structure-aware variational autoencoder that synthesizes realistic FC matrices for both
patient and control groups. Built on this generative backbone, we develop a multi-level knowledge
distillation strategy that aligns predictions and graph representations between new-site data and
replayed samples. To further enhance efficiency, we incorporate a hierarchical contextual bandit
scheme for adaptive replay sampling.Experiments on multi-site datasets for major depressive disorder
(MDD), schizophrenia (SZ), and autism spectrum disorder (ASD) show that the proposed generative
model enhances data augmentation quality, and the overall continual learning framework substantially
outperforms existing methods in mitigating catastrophic forgetting. Our code is available at
https://github.com/4me808/FORGE.

## Key concepts

- [[concepts/brain-imaging-analysis|Brain Imaging Analysis]]
- [[concepts/continual-learning|Continual Learning]]
- [[concepts/fmri-decoding|fMRI Decoding]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]

## Source note

- [[sources/1000 - Continual Learning for fMRI-Based Brain Disorder Diagnosis via Functional Connectivity Matrices Generative Replay]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Qianyu, Yu, Shujian

