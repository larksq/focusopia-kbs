# From Text to Talk: Audio-Language Model Needs Non-Autoregressive Joint Training

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: From Text to Talk: Audio-Language Model Needs Non-Autoregressive Joint Training
- OpenReview: https://openreview.net/forum?id=e3XLWHFrnr
- PDF URL: https://openreview.net/pdf/90f0216be212ae7d4a1422cc204c1d014cfa456b.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0027__e3XLWHFrnr__from-text-to-talk-audio-language-model-needs-non-autoregressive-joint-training.pdf
- Local PDF status: existing (887388 bytes)
- Venue: ICLR 2026 Poster
- Primary area: foundation or frontier models, including LLMs
- Authors: Tianqiao Liu, Xueyi Li, Hao Wang, Haoxuan Li, Zhichao Chen, Weiqi Luo, Zitao Liu
- Keywords: Large Multimodal Models, Multi-token Prediction, Non-Autoregressive Learning

## TLDR
No TLDR provided.

## Abstract
Recent advances in large language models (LLMs) have attracted significant interest in extending their capabilities to multimodal scenarios, particularly for speech-to-speech (S2S) conversational systems. However, existing multimodal models handling interleaved audio and text rely on autoregressive (AR) methods, overlooking that text depends on target-target relations whereas audio depends mainly on source-target relations. In this work, we propose Text-to-Talk (TtT), a unified audio-text framework that integrates AR text generation with non-autoregressive (NAR) audio diffusion in a single Transformer. By leveraging the any-order AR property of absorbing discrete diffusion, our approach provides a unified training objective for text and audio. To support this hybrid generation paradigm, we design a modality-aware attention mechanism that enforces causal decoding for text while allowing bidirectional modeling within audio spans, and further introduce three training strategies that reduce train-test discrepancies. During inference, TtT employs block-wise diffusion to synthesize audio in parallel while flexibly handling variable-length outputs. Comprehensive experiments on audio question answering (Audio-QA), automatic speech recognition (ASR), automated audio caption (AAC) and S2S benchmarks show that TtT consistently surpasses strong AR and NAR baselines, with additional ablation and training-strategy analyses confirming the contribution of each component.
