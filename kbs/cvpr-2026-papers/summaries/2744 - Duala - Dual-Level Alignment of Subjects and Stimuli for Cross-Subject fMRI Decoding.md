---
doc_type: short
full_text: sources/2744 - Duala - Dual-Level Alignment of Subjects and Stimuli for Cross-Subject fMRI Decoding.md
---

# 2744. Duala: Dual-Level Alignment of Subjects and Stimuli for Cross-Subject fMRI Decoding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Duala: Dual-Level Alignment of Subjects and Stimuli for Cross-Subject fMRI Decoding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Duala_Dual-Level_Alignment_of_Subjects_and_Stimuli_for_Cross-Subject_fMRI_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Duala_Dual-Level_Alignment_of_Subjects_and_Stimuli_for_Cross-Subject_fMRI_CVPR_2026_paper.pdf

## Abstract-backed summary

Cross-subject visual decoding aims to reconstruct visual experiences from brain activity across
individuals, enabling more scalable and practical brain-computer interfaces. However, existing
methods often suffer from degraded performance when adapting to new subjects with limited data, as
they struggle to preserve both the semantic consistency of stimuli and the alignment of brain
responses. To address these challenges, we propose Duala, a dual-level alignment framework designed
to achieve stimulus-level consistency and subject-level alignment in fMRI-based cross-subject visual
decoding. (1) At the stimulus level, Duala introduces a semantic alignment and relational
consistency strategy that preserves intra-class similarity and inter-class separability, maintaining
clear semantic boundaries during adaptation. (2) At the subject level, a distribution-based feature
perturbation mechanism is developed to capture both global and subject-specific variations, enabling
adaptation to individual neural representations without overfitting. Experiments on the Natural
Scenes Dataset (NSD) demonstrate that Duala effectively improves alignment across subjects.
Remarkably, even when fine-tuned with only about one hour of fMRI data, Duala achieves over 81.1%
image-to-brain retrieval accuracy and consistently outperforms existing fine-tuning strategies in
both retrieval and reconstruction. Our code is available at https://github.com/ShumengLI/Duala.

## Key concepts

- [[concepts/brain-imaging-analysis|Brain Imaging Analysis]]
- [[concepts/fmri-decoding|fMRI Decoding]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/2744 - Duala - Dual-Level Alignment of Subjects and Stimuli for Cross-Subject fMRI Decoding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Shumeng, Guo, Jintao, Zhang, Jian, Zhou, Yulin, Cao, Luyang, Shi, Yinghuan

