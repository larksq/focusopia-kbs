---
doc_type: short
full_text: sources/2992 - Intervention-Aware Multiscale Representation Learning from Imaging Phenomics and Perturbation Transcriptomics.md
---

# 2992. Intervention-Aware Multiscale Representation Learning from Imaging Phenomics and Perturbation Transcriptomics

**Source type:** CVPR 2026 accepted paper
**Paper title:** Intervention-Aware Multiscale Representation Learning from Imaging Phenomics and Perturbation Transcriptomics
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Intervention-Aware_Multiscale_Representation_Learning_from_Imaging_Phenomics_and_Perturbation_Transcriptomics_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Intervention-Aware_Multiscale_Representation_Learning_from_Imaging_Phenomics_and_Perturbation_Transcriptomics_CVPR_2026_paper.pdf

## Abstract-backed summary

Microscopy-based phenotypic profiling is scalable for drug discovery but lacks the mechanistic depth
of transcriptomics, which remains costly and scarce. Existing multimodal approaches either use
images to support other modalities or naively align representations by sample identity, ignoring
cell-type and dose variations in weakly paired data-limiting generalization to unseen interventions.
In this paper, we introduce an intervention-aware distillation framework that leverages
perturbational transcriptomics to guide image representation learning. A transcriptome-conditioned
teacher integrates gene expression and intervention metadata to produce soft distributions over a
chemistry-aware codebook organized by drug similarity. The teacher employs a fine-tuned single-cell
foundation model to encode cell-type context and disentangle dose effects. An image-only student
learns to predict these distributions from microscopy alone, distilling mechanistic knowledge while
operating independently at test time. This design emphasizes intervention semantics rather than
identity alignment and explicitly handles dose and cell-type mismatches. We provide theoretical
guarantees showing that transcriptomic guidance tightens the risk bound for image-based prediction.
On Cell Painting and RxRx datasets paired with L1000, our method significantly improves one-shot
transfer to unseen interventions and drug-target gene discovery compared to self-supervised and
alignment baselines

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/2992 - Intervention-Aware Multiscale Representation Learning from Imaging Phenomics and Perturbation Transcriptomics]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Jiayuan, Liu, Ruoqi, Gu, Zishan, Zhang, Ping

