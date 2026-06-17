---
doc_type: source
venue: CVPR 2026
paper_index: 1778
---

# 1778. Adapting a Pre-trained Single-Cell Foundation Model to Spatial Gene Expression Generation from Histology Images

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fang_Adapting_a_Pre-trained_Single-Cell_Foundation_Model_to_Spatial_Gene_Expression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fang_Adapting_a_Pre-trained_Single-Cell_Foundation_Model_to_Spatial_Gene_Expression_CVPR_2026_paper.pdf
- Authors: Fang, Donghai, Li, Yongheng, Wang, Zhen, Zeng, Yuansong, Min, Wenwen
- Local PDF: not downloaded

## Linked summary

- [[summaries/1778 - Adapting a Pre-trained Single-Cell Foundation Model to Spatial Gene Expression Generation from Histology Images]]

## Concepts

- [[concepts/spatial-transcriptomics|Spatial Transcriptomics]]
- [[concepts/talking-head-synthesis|Talking Head Synthesis]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

Spatial transcriptomics (ST) enables spot-level in situ expression profiling, but its high cost and
limited throughput motivate predicting expression directly from H&E-stained histology. Recent
advances explore using score- or flow-based generative models to estimate the conditional
distribution of gene expression from histology, offering a flexible alternative to deterministic
regression approaches. However, most existing generative approaches omit explicit modeling of
gene-gene dependencies, undermining biological coherence. Single-cell foundation models (sc-FMs),
pre-trained across diverse cell populations, capture these critical gene relationships that
histology alone cannot reveal. Yet, applying expression-only sc-FMs to histology-conditioned
expression modeling is nontrivial due to the absence of a visual pathway, a mismatch between their
pre-training and conditional ST objectives, and the scarcity of mixed-cell ST supervision. To
address these challenges, we propose **HINGE** (**HI**stology-co**N**ditioned **GE**neration), which
retrofits a pre-trained sc-FM into a conditional expression generator while mostly preserving its
learned gene relationships. We achieve this by introducing **SoftAdaLN**, a lightweight,
identity-initialized modulation that injects layer-wise visual context into the backbone, coupled
with an expression-space **masked diffusion** objective and a warm-start curriculum to ensure
objective alignment and training stability. Evaluated on three ST datasets, HINGE outperforms
state-of-the-art baselines on mean Pearson correlation and yields more accurate spatial marker
expression patterns and higher pairwise co-expression consistency, establishing a practical route to
adapt pre-trained sc-FMs for histology-conditioned spatial expression generation.

