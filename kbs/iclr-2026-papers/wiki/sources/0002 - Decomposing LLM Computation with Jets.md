# Decomposing LLM Computation with Jets

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Decomposing LLM Computation with Jets
- OpenReview: https://openreview.net/forum?id=u6JLh0BO5h
- PDF URL: https://openreview.net/pdf/1673c50e0097be73d6945813a79ffe2bdb7cf10d.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0002__u6JLh0BO5h__decomposing-llm-computation-with-jets.pdf
- Local PDF status: existing (3149998 bytes)
- Venue: ICLR 2026 Poster
- Primary area: interpretability and explainable AI
- Authors: Yihong Chen, Xiangxiang Xu, Pontus Stenetorp, Sebastian Riedel, Luca Franceschi
- Keywords: decomposition, transformer, neural-symbolic, n-grams, interpretability, controllability

## TLDR
We introduce jet expansions: operators that "cuts through" LLM entaglement, separating parts of computation of interest and enabling systematic model inspection like n-gram tables

## Abstract
Large language models are becoming general knowledge engines for diverse applications. However, their computations are deeply entangled after training, resisting modularization which complicates interpretability, auditing, and long-term maintenance. We introduce Jet Expansions, a framework for expanding computational graphs using jet operators that generalize truncated Taylor series. Our method systematically decomposes language models into explicit input-to-output computational paths and complementary remainders. This functional decomposition provides a principled, knife-like operator for cutting through entanglement in LLMs, enabling scalable model inspection. We demonstrate how Jet Expansions ground and subsume the popular interpretability technique Logit Lens, reveal a (super-)exponential path structure with respect to recursive residual depth, and support several interpretability applications, including sketching a transformer language model with $n$-gram statistics extracted from its computations and indexing model toxicity levels *without* curated benchmarks.
