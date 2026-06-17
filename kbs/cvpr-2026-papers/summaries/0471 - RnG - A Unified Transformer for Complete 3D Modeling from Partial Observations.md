---
doc_type: short
full_text: sources/0471 - RnG - A Unified Transformer for Complete 3D Modeling from Partial Observations.md
---

# 0471. RnG: A Unified Transformer for Complete 3D Modeling from Partial Observations

**Source type:** CVPR 2026 accepted paper
**Paper title:** RnG: A Unified Transformer for Complete 3D Modeling from Partial Observations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiang_RnG_A_Unified_Transformer_for_Complete_3D_Modeling_from_Partial_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiang_RnG_A_Unified_Transformer_for_Complete_3D_Modeling_from_Partial_CVPR_2026_paper.pdf

## Abstract-backed summary

Humans perceive the 3D world from limited 2D observations. While recent feed-forward generalizable
3D reconstruction models can recover structures from sparse images, they typically represent only
observed regions, leaving unseen geometry unmodeled. This raises a fundamental question: Can we
infer complete 3D structure from partial observations? We present RnG (Reconstruction and
Generation), a feed-forward Transformer that unifies reconstruction and generation by predicting an
implicit, complete 3D representation. RnG introduces a reconstruction-guided causal attention
mechanism that separates reconstruction and generation at the attention level while treating the
KV-cache as an implicit 3D representation. Arbitrary poses can efficiently query this cache to
render high-fidelity RGBD outputs. RnG accurately reconstructs visible geometry while generating
plausible unseen structures and appearance. It achieves state-of-the-art performance in
generalizable 3D reconstruction and novel view generation, while being efficient enough for
real-time interactive applications.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/sparse-view-3d-reconstruction|Sparse-View 3D Reconstruction]]

## Source note

- [[sources/0471 - RnG - A Unified Transformer for Complete 3D Modeling from Partial Observations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiang, Mochu, Shen, Zhelun, Li, Xuesong, Ren, Jiahui, Zhang, Jing, Zhao, Chen, Liu, Shanshan, Feng, Haocheng, Wang, Jingdong, Dai, Yuchao

