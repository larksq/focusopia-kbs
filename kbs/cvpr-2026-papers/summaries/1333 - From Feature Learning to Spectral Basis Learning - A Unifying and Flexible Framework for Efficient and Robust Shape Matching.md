---
doc_type: short
full_text: sources/1333 - From Feature Learning to Spectral Basis Learning - A Unifying and Flexible Framework for Efficient and Robust Shape Matching.md
---

# 1333. From Feature Learning to Spectral Basis Learning: A Unifying and Flexible Framework for Efficient and Robust Shape Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Feature Learning to Spectral Basis Learning: A Unifying and Flexible Framework for Efficient and Robust Shape Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_From_Feature_Learning_to_Spectral_Basis_Learning_A_Unifying_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_From_Feature_Learning_to_Spectral_Basis_Learning_A_Unifying_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Shape matching is a fundamental task in computer graphics and vision, with deep functional maps
becoming a prominent paradigm. However, existing methods primarily focus on learning informative
feature representations by constraining pointwise and functional maps, while neglecting the
optimization of the spectral basis--a critical component of the functional map pipeline. This
oversight often leads to suboptimal matching results. Furthermore, many current approaches rely on
conventional, time-consuming functional map solvers, incurring significant computational overhead.
To bridge these gaps, we introduce Advanced Functional Maps, a framework that generalizes standard
functional maps by replacing fixed basis functions with learnable ones, supported by rigorous
theoretical guarantees. Specifically, the spectral basis is optimized through a set of learned
inhibition functions. Building on this, we propose the first unsupervised spectral basis learning
method for robust non-rigid 3D shape matching, enabling the joint, end-to-end optimization of
feature extraction and basis functions. Our approach incorporates a novel heat diffusion module and
an unsupervised loss function, alongside a streamlined architecture that bypasses expensive solvers
and auxiliary losses. Extensive experiments demonstrate that our method significantly outperforms
state-of-the-art feature-learning approaches, particularly in challenging non-isometric and
topological noise scenarios, while maintaining high efficiency. Finally, we reveal that optimizing
basis functions is equivalent to spectral convolution, where inhibition functions act as filters.
This insight enables enhanced representations inspired by spectral graph networks, opening new
avenues for future research. Our code is available at
https://github.com/LuoFeifan77/Unsupervised-Spectral-Basis-Learning.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/1333 - From Feature Learning to Spectral Basis Learning - A Unifying and Flexible Framework for Efficient and Robust Shape Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Feifan, Chen, Hongyang

