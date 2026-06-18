# Why We Need New Benchmarks for Local Intrinsic Dimension Estimation

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Why We Need New Benchmarks for Local Intrinsic Dimension Estimation
- OpenReview: https://openreview.net/forum?id=ZEf03Uunvk
- PDF URL: https://openreview.net/pdf/88bbda820d2f79b397171d3dca3bb65cc8637253.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0041__ZEf03Uunvk__why-we-need-new-benchmarks-for-local-intrinsic-dimension-estimation.pdf
- Local PDF status: existing (1663747 bytes)
- Venue: ICLR 2026 Poster
- Primary area: datasets and benchmarks
- Authors: Piotr Tempczyk, Dominik Filipiak, Łukasz Garncarek, Ksawery Smoczyński, Adam Kurpisz
- Keywords: Local intrinsic dimension estimation, LIDL, FLIPD, Diffusion Models, Benhamark, Normalizing Flows, ESS, Normal Bundle, NB, LID

## TLDR
We show that LID estimation community needs new benchmarks for intrinsic dimension estimation and come to interesting conclusions on the performance of existing algorithms.

## Abstract
Neural Local Intrinsic Dimension (LID) estimators are typically bound to domain-specific architectures whose inductive biases can yield inconsistent estimates for the same underlying manifold. Existing evaluations either use overly simple synthetic data (with known LID) or real datasets (with unknown LID), obscuring true performance. We introduce a principled benchmarking framework that (i) maps the same manifold into multiple domain representations while preserving its structure, enabling like-for-like cross-architecture tests; (ii) designs harder variants of popular datasets that target key manifold properties; and (iii) applies controlled transformations with known LID shifts to stress-test methods even when absolute LID is unknown. Across this suite, including non-trivial synthetic datasets, we show that accuracy on simple manifolds does not transfer across domains and that state-of-the-art methods fail under targeted stressors, revealing clear failure modes and areas for improvement. Data and code are available: https://github.com/DominikFilipiak/LID-Benchmarks.
