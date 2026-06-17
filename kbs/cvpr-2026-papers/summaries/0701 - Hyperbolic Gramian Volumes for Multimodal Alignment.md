---
doc_type: short
full_text: sources/0701 - Hyperbolic Gramian Volumes for Multimodal Alignment.md
---

# 0701. Hyperbolic Gramian Volumes for Multimodal Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hyperbolic Gramian Volumes for Multimodal Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Na_Hyperbolic_Gramian_Volumes_for_Multimodal_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Na_Hyperbolic_Gramian_Volumes_for_Multimodal_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal contrastive learning typically relies on pairwise similarities for alignment, but recent
work has shown that Gramian volumes can capture higher-order correlations across modalities.
However, Euclidean Gramian volumes suffer from volume collapse under L2 normalization, concentrating
near unity with minimal discriminative variance. Hyperbolic geometry's exponential volume growth
naturally addresses this via variance preservation, motivating us to extend Gramian alignment to
hyperbolic space. Yet preliminary experiments reveal that pure hyperbolic geometry alone is
insufficient: while it preserves variance, it underperforms Euclidean baselines on cross-category
discrimination. We introduce HyperGRAM, a hybrid geometry framework that combines Euclidean
discriminative stability with hyperbolic semantic variance through learnable mixing. Using the
numerically stable Lorentz model, HyperGRAM enables volumes to serve dual roles: discriminating
matched from mismatched triplets while preserving semantic sensitivity within matched pairs that
reflects interpretation spaces (the set of valid multimodal realizations). Evaluation across four
video-text benchmarks demonstrates that hybrid geometry consistently outperforms both pure Euclidean
and pure hyperbolic variants, achieving significant zero-shot improvements with cross-dataset
semantic sensitivity exhibiting contrasting correlation patterns.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/0701 - Hyperbolic Gramian Volumes for Multimodal Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Na, Saiyang, Jiang, Feng, Zhou, Qifeng, Zhong, Wenliang, Dang, Thao M., Guo, Yuzhi, Ma, Hehuan, Li, Chunyuan, An, Weizhi, Huang, Junzhou

