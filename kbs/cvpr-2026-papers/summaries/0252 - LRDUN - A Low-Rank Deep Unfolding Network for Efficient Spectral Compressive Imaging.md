---
doc_type: short
full_text: sources/0252 - LRDUN - A Low-Rank Deep Unfolding Network for Efficient Spectral Compressive Imaging.md
---

# 0252. LRDUN: A Low-Rank Deep Unfolding Network for Efficient Spectral Compressive Imaging

**Source type:** CVPR 2026 accepted paper
**Paper title:** LRDUN: A Low-Rank Deep Unfolding Network for Efficient Spectral Compressive Imaging
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_LRDUN_A_Low-Rank_Deep_Unfolding_Network_for_Efficient_Spectral_Compressive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_LRDUN_A_Low-Rank_Deep_Unfolding_Network_for_Efficient_Spectral_Compressive_CVPR_2026_paper.pdf

## Abstract-backed summary

Deep unfolding networks (DUNs) have achieved remarkable success and become the mainstream paradigm
for spectral compressive imaging (SCI) reconstruction. Existing DUNs are derived from full-HSI
imaging models, where each stage operates directly on the high-dimensional HSI, refining the entire
data cube based on the single 2D coded measurement. However, this paradigm leads to computational
redundancy and suffers from the ill-posed nature of mapping 2D residuals back to 3D space of HSI. In
this paper, we propose two novel imaging models corresponding to the spectral basis and subspace
image by explicitly integrating low-rank (LR) decomposition with the sensing model. Compared to
recovering the full HSI, estimating these compact low-dimensional components significantly mitigates
the ill-posedness. Building upon these novel models, we develop the Low-Rank Deep Unfolding Network
(LRDUN), which jointly solves the two subproblems within an unfolded proximal gradient descent (PGD)
framework. Furthermore, we introduce a Generalized Feature Unfolding Mechanism (GFUM) that decouples
the physical rank in the data-fidelity term from the feature dimensionality in the prior module,
enhancing the representational capacity and flexibility of the network. Extensive experiments on
simulated and real datasets demonstrate that the proposed LRDUN achieves state-of-the-art (SOTA)
reconstruction quality with significantly reduced computational cost. Code is available at
https://github.com/huang-he99/LRDUN.

## Key concepts

- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Source note

- [[sources/0252 - LRDUN - A Low-Rank Deep Unfolding Network for Efficient Spectral Compressive Imaging]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, He, Guo, Yujun, He, Wei

