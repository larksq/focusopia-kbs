# Q-RAG: Long Context Multi‑Step Retrieval via Value‑Based Embedder Training

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Q-RAG: Long Context Multi‑Step Retrieval via Value‑Based Embedder Training
- OpenReview: https://openreview.net/forum?id=MS9nWFY7LG
- PDF URL: https://openreview.net/pdf/4949b625d7a7f3fa5138bd6098f1328306e019f6.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0023__MS9nWFY7LG__q-rag-long-context-multi-step-retrieval-via-value-based-embedder-training.pdf
- Local PDF status: existing (2447178 bytes)
- Venue: ICLR 2026 Oral
- Primary area: reinforcement learning
- Authors: Artyom Sorokin, Nazar Buzun, Aleksandr Anokhin, Egor KONSTANTINOVICH VEDERNIKOV, Petr Anokhin, Mikhail Burtsev, Evgeny Burnaev
- Keywords: Reinforcement Learning, RL, QA, Long-context, RAG, NLP

## TLDR
No TLDR provided.

## Abstract
Retrieval-Augmented Generation (RAG) methods enhance LLM performance by efficiently filtering relevant context for LLMs, reducing hallucinations and inference cost.
However, most existing RAG methods focus on single-step retrieval, which is often insufficient for answering complex questions that require multi-step search.
Recently, multi-step retrieval approaches have emerged, typically involving the fine-tuning of small LLMs to perform multi-step retrieval.
This type of fine-tuning is highly resource-intensive and does not enable the use of larger LLMs.
In this work, we propose Q-RAG, a novel approach that fine-tunes the Embedder model for multi-step retrieval using reinforcement learning (RL).
Q-RAG offers a competitive, resource-efficient alternative to existing multi-step retrieval methods for open-domain question answering and achieves state-of-the-art results on the popular long-context benchmarks BabiLong and RULER for contexts up to 10M tokens. Code is available at: https://github.com/griver/Q-RAG.
