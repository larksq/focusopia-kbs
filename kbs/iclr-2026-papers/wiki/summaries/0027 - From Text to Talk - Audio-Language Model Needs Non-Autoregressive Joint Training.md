---
doc_type: short
full_text: sources/0027 - From Text to Talk - Audio-Language Model Needs Non-Autoregressive Joint Training.md
---

# From Text to Talk: Audio-Language Model Needs Non-Autoregressive Joint Training

## Source
- **Paper title:** From Text to Talk: Audio-Language Model Needs Non-Autoregressive Joint Training
- **OpenReview:** https://openreview.net/forum?id=e3XLWHFrnr
- **PDF:** https://openreview.net/pdf/90f0216be212ae7d4a1422cc204c1d014cfa456b.pdf
- **Venue:** ICLR 2026 Poster
- **Authors:** Tianqiao Liu, Xueyi Li, Hao Wang, Haoxuan Li, Zhichao Chen, Weiqi Luo, Zitao Liu

## Summary
This paper proposes **Text-to-Talk (TtT)**, a unified audio-text framework for multimodal generation that combines **autoregressive (AR) text generation** with **non-autoregressive (NAR) audio diffusion** inside a single Transformer. The core claim is that existing interleaved audio-text models are overly AR-centric, even though text and audio have different dependency structures: text mainly requires target-to-target dependencies, while audio relies more on source-to-target conditioning.

To address this mismatch, the authors use the **any-order AR property of absorbing discrete diffusion** to build a shared training objective for both modalities. This allows the model to train text and audio generation together rather than treating audio as a purely sequential AR problem.

## Key Ideas
- **Hybrid generation paradigm:** AR for text, NAR diffusion for audio.
- **Unified objective:** one Transformer learns both modalities through a shared training formulation.
- **Modality-aware attention:**
  - enforces causal decoding for text,
  - allows bidirectional context within audio spans.
- **Training strategies:** three techniques are introduced to reduce train-test mismatch.
- **Inference design:** block-wise diffusion generates audio in parallel and supports variable-length outputs.

## Findings
The paper reports broad improvements over strong baselines across multiple tasks:
- **Audio question answering (Audio-QA)**
- **Automatic speech recognition (ASR)**
- **Automated audio captioning (AAC)**
- **Speech-to-speech (S2S) benchmarks**

Across these tasks, TtT consistently outperforms both AR and NAR baselines. The ablation studies and training-strategy analyses suggest that the gains come from the combination of:
- modality-specific attention behavior,
- the joint AR/NAR objective,
- and the inference-time block-wise diffusion setup.

## Why It Matters
The paper argues that speech-oriented multimodal systems should not force all modalities into the same generation style. Instead, [[concepts/non-autoregressive-learning]] can be used where it is a better fit for audio, while text retains the strengths of [[concepts/autoregressive-generation]]. This makes TtT a useful reference point for future [[concepts/large-multimodal-models]] and [[concepts/speech-to-speech-systems]] that need to handle interleaved audio and text more naturally.

## Notable Concepts
- [[concepts/non-autoregressive-learning]]
- [[concepts/multi-token-prediction]]
- [[concepts/large-multimodal-models]]
- [[concepts/speech-to-speech-systems]]
- [[concepts/discrete-diffusion]]
- [[concepts/modality-aware-attention]]

## Takeaway
TtT shows that joint training with AR text and NAR audio can improve speech-language modeling by matching each modality to the generation structure it needs most.

## Related Concepts
- [[concepts/multi-modal-learning]]
- [[concepts/loss-design]]
- [[concepts/variable-cardinality-prediction]]
- [[concepts/adaptive-compute]]
- [[concepts/bidirectional-complementary-attention]]
- [[concepts/transformer-theory]]
