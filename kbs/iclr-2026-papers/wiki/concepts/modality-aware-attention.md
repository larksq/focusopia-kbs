---
sources: [summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit.md, summaries/0027 - From Text to Talk - Audio-Language Model Needs Non-Autoregressive Joint Training.md]
brief: Attention that adapts decoding rules to each modality's dependency structure.
---

# Modality-Aware Attention

## Definition
Modality-aware attention is an attention design that changes its masking or context access rules depending on the modality being generated. Instead of using one uniform attention pattern for all tokens, it enforces the structure each modality needs: causal, left-to-right attention for text, and bidirectional or span-level context for audio.

## Why it matters
In multimodal sequence models, text and audio do not behave the same way. Text generation is typically **autoregressive**, meaning each token depends on previous tokens. Audio generation, especially in the setting discussed in [[summaries/0027 - From Text to Talk - Audio-Language Model Needs Non-Autoregressive Joint Training]], benefits from **non-autoregressive** or partially parallel modeling because audio segments depend more on source conditioning than on strict token-by-token ordering.

A single shared attention pattern can therefore be a poor fit. Modality-aware attention addresses this by matching the model's information flow to the generation mode of each modality.

## How it is used in From Text to Talk
The paper introduces **Text-to-Talk (TtT)**, a unified audio-text framework that combines AR text generation with NAR audio diffusion in one Transformer. Within that design, modality-aware attention serves two functions:

- **Text spans:** enforce causal decoding so text generation remains autoregressive.
- **Audio spans:** allow bidirectional modeling inside audio regions, which is more suitable for diffusion-style or non-autoregressive synthesis.

This lets the same model support both generation styles without forcing audio to follow text-like sequential constraints.

## Key properties
- **Modality-specific control:** different attention behavior for text and audio.
- **Causal text generation:** preserves left-to-right dependency for language tokens.
- **Bidirectional audio context:** lets audio tokens attend within spans more freely.
- **Shared Transformer backbone:** one architecture can support hybrid generation.
- **Better train-test alignment:** helps reduce mismatch between training objectives and inference behavior.

## Relationship to other concepts
- [[concepts/non-autoregressive-learning]] — modality-aware attention is useful when audio is modeled non-autoregressively.
- [[concepts/discrete-diffusion]] — the audio side of TtT relies on diffusion-style generation.
- [[concepts/autoregressive-generation]] — the text side remains autoregressive.
- [[concepts/large-multimodal-models]] — an example of architectural adaptation for multimodal systems.
- [[concepts/speech-to-speech-systems]] — relevant to interleaved audio-text conversational models.

## Takeaway
Modality-aware attention is a simple but powerful idea: let each modality attend in the way that best matches its generation structure, rather than imposing one universal masking scheme.

See also: [[summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit]]