---
doc_type: short
full_text: sources/1330 - Subspace Alignment for CLIP-based Continual Learning via Canonical Correlation Analysis.md
---

# 1330. Subspace Alignment for CLIP-based Continual Learning via Canonical Correlation Analysis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Subspace Alignment for CLIP-based Continual Learning via Canonical Correlation Analysis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Subspace_Alignment_for_CLIP-based_Continual_Learning_via_Canonical_Correlation_Analysis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Subspace_Alignment_for_CLIP-based_Continual_Learning_via_Canonical_Correlation_Analysis_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in CLIP-based continual learning have shown the potential of leveraging pre-trained
vision-language models for sequential tasks. However, existing methods overlook a key problem we
call Asymmetric Drift. In unimodal CLIP-based continual learning, the visual branch undergoes
stronger adaptation because the visual distribution shifts significantly, whereas the text branch
remains relatively stable due to the low variance of textual prompts. This imbalance increases the
modality distance and degrades cross-modal alignment over time. To address this issue, we propose
CCA-CL, a framework that accumulates visual-textual covariance statistics across tasks and solves
Canonical Correlation Analysis to compute a shared subspace. In this subspace, the distance between
visual and textual features is minimized, enabling better alignment without modifying CLIP
parameters. This also makes our method naturally compatible with exemplar-free CL settings. To
further capture nonlinear relationships that linear Canonical Correlation Analysis is hard to model,
we introduce Random Fourier Projection as an extension. Experimental results demonstrate that CCA-CL
effectively mitigates the asymmetric drift problem and achieves state-of-the-art performance on
several benchmarks.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1330 - Subspace Alignment for CLIP-based Continual Learning via Canonical Correlation Analysis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Huan, Dong, Shuyu, Zheng, Yujin, Wang, Dingwen, Fan, Shenghua, Lyu, Fan

