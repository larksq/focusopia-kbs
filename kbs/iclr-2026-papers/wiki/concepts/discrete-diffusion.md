---
sources: [summaries/0032 - Stopping Computation for Converged Tokens in Masked Diffusion-LM Decoding.md, summaries/0030 - Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation.md, summaries/0027 - From Text to Talk - Audio-Language Model Needs Non-Autoregressive Joint Training.md]
brief: Diffusion-style generation over discrete tokens via iterative denoising
---

# Discrete Diffusion

Discrete diffusion is a generative modeling approach that applies diffusion-style corruption and denoising to **discrete symbols** rather than continuous values. Instead of gradually refining pixels or audio waveforms in continuous space, the model operates over token-like representations, making it suitable for language, speech units, and other categorical modalities.

## Core Idea

In a discrete diffusion process, a clean sequence is progressively transformed into a noisy, masked, or partially corrupted version, and a model learns to recover the original sequence through iterative denoising. This makes discrete diffusion a natural fit for settings where the output is made of discrete tokens and where **parallel or block-wise generation** is desirable.

Compared with standard [[concepts/autoregressive-generation]], discrete diffusion can reduce strict left-to-right constraints and support more flexible decoding. It is often paired with [[concepts/non-autoregressive-learning]] when the goal is to model outputs that benefit from bidirectional context or non-sequential synthesis.

A key practical advantage is that discrete diffusion decoders can be **compute-adaptive**: as tokens become stable, later steps need not spend equal effort on every position. This idea appears in masked diffusion decoding methods such as SureLock, which locks converged tokens and skips recomputation for them while still allowing other positions to attend to their cached states.

## Why It Matters

Discrete diffusion is important because it offers a middle ground between fully autoregressive generation and fully independent prediction. It can:

- model discrete outputs with iterative refinement,
- support parallel generation during inference,
- better capture bidirectional dependencies inside spans or segments,
- enable joint training schemes for multimodal systems,
- and reduce wasted compute by stopping work on converged token positions.

These properties make it especially useful in [[concepts/large-multimodal-models]] and speech-language settings where audio and text may require different generation dynamics.

## In the Source Paper

In [[summaries/0027 - From Text to Talk - Audio-Language Model Needs Non-Autoregressive Joint Training]], discrete diffusion is used as the audio-generation backbone for the proposed Text-to-Talk framework. The paper highlights the **any-order AR property of absorbing discrete diffusion**, which helps unify training for text and audio within a single Transformer.

The paper’s key use of discrete diffusion is to support:

- **non-autoregressive audio generation**,
- **bidirectional modeling within audio spans** via modality-aware attention,
- and **block-wise diffusion inference** that synthesizes audio in parallel while handling variable-length outputs.

This design reflects the paper’s central claim: text and audio have different dependency structures, so a single generative framework should not force both modalities into the same AR pattern.

In [[summaries/0032 - Stopping Computation for Converged Tokens in Masked Diffusion-LM Decoding]], discrete diffusion is used for masked language modeling with iterative token refinement. The paper introduces **SureLock**, a mechanism that detects when an unmasked token’s posterior has stabilized and then **locks** that token so later steps can skip its query projection and feed-forward computation. Its keys and values are cached so other positions can still attend to the token.

That work shows an important extension of discrete diffusion inference: once some tokens have converged, the decoder can stop recomputing them and focus compute on the remaining unlocked positions. The paper reports that this reduces algorithmic FLOPs by **30–50%** on LLaDA-8B while maintaining comparable generation quality.

## Key Characteristics

- **Discrete-state denoising:** operates on categorical tokens or token-like units.
- **Iterative refinement:** generation happens over multiple denoising steps.
- **Flexible ordering:** some variants allow any-order reconstruction behavior.
- **Parallelism-friendly:** inference can synthesize multiple positions at once.
- **Modality-aware use:** especially effective where one modality benefits from non-causal context.
- **Compute-adaptive decoding:** converged positions can be locked to avoid redundant work while preserving attention access for other tokens.

## Related Concepts

- [[concepts/non-autoregressive-learning]]
- [[concepts/multi-token-prediction]]
- [[concepts/large-multimodal-models]]
- [[concepts/modality-aware-attention]]
- [[concepts/autoregressive-generation]]
- [[concepts/iterative-decoding]]
- [[concepts/compute-efficient-sampling]]
- [[concepts/adaptive-computation]]
- [[concepts/attention-caching]]
- [[concepts/token-convergence]]
- [[summaries/0027 - From Text to Talk - Audio-Language Model Needs Non-Autoregressive Joint Training]]
- [[summaries/0032 - Stopping Computation for Converged Tokens in Masked Diffusion-LM Decoding]]

## Practical Interpretation

If autoregressive generation is like writing one word at a time from left to right, discrete diffusion is closer to repeatedly filling in and correcting a whole draft of discrete tokens until it becomes coherent. That makes it a strong option for multimodal systems that need both structure and flexibility.

It also suggests a useful efficiency pattern: once some parts of the draft are stable, the model can stop revisiting them and spend effort only where uncertainty remains.

See also: [[summaries/0030 - Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation]]