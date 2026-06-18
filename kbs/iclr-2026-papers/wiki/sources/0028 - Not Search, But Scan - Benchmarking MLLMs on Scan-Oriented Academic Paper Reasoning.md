# Not Search, But Scan: Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Not Search, But Scan: Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning
- OpenReview: https://openreview.net/forum?id=GDA1yB6yDP
- PDF URL: https://openreview.net/pdf/d87d9d7464d60cba26df7c0f9f656f39c7b8ef42.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0028__GDA1yB6yDP__not-search-but-scan-benchmarking-mllms-on-scan-oriented-academic-paper-reasoning.pdf
- Local PDF status: existing (14526988 bytes)
- Venue: ICLR 2026 Poster
- Primary area: datasets and benchmarks
- Authors: Rongjin Li, Zichen Tang, Xianghe Wang, Xinyi Hu, Zhengyu Wang, Zhengyu Lu, Yiling Huang, Jiayuan Chen, Weisheng Tan, Jiacheng Liu, Zhongjun Yang, Haihong E
- Keywords: Multimodal Large Language Models; Academic Paper Reasoning; Scan-Oriented Reasoning

## TLDR
We present ScholScan, a scan-oriented benchmark for full-paper scholarly reasoning that requires models to build a paper-level evidence view; spanning 1,800 questions from 715 papers, which exposes MLLM gaps and shows RAG ineffective.

## Abstract
With the rapid progress of multimodal large language models (MLLMs), AI already performs well at literature retrieval and certain reasoning tasks, serving as a capable assistant to human researchers, yet it remains far from autonomous research. The fundamental reason is that current work on academic paper reasoning is largely confined to a search-oriented paradigm centered on pre-specified targets, with reasoning grounded in relevance retrieval, which struggles to support researcher-style full-document understanding, reasoning, and verification. To bridge this gap, we propose **ScholScan**, a new benchmark for academic paper reasoning. ScholScan introduces a scan-oriented task setting that asks models to read and cross-check entire papers like human researchers, scanning the document to identify consistency issues. The benchmark comprises 1,800 carefully annotated questions drawn from nine error categories across 13 natural-science domains and 715 papers, and provides detailed annotations for evidence localization and reasoning traces, together with a unified evaluation protocol. We assessed 15 models across 24 input configurations and conducted a fine-grained analysis of MLLM capabilities for all error categories. Across the board, retrieval-augmented generation (RAG) methods yield no significant improvements, revealing systematic deficiencies of current MLLMs on scan-oriented tasks and underscoring the challenge posed by ScholScan. We expect ScholScan to be the leading and representative work of the scan-oriented task paradigm.
