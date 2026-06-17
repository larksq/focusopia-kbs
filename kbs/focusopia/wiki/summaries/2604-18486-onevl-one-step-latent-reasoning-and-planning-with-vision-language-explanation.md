---
doc_type: short
full_text: sources/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2249
focusopia_cluster_tags:
  - focusopia/cluster/verifiable-rewards-2249
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/verifiable-rewards-2249
---

# OneVL: One-Step Latent Reasoning and Planning with Vision-Language Explanation

## Source

- **Type:** arXiv paper
- **arXiv ID:** 2604.18486
- **Canonical URL:** https://arxiv.org/abs/2604.18486
- **PDF:** https://arxiv.org/pdf/2604.18486
- **Published:** 2026-04-20
- **Authors:** Jinghui Lu, Jiayi Guan, Zhijian Huang, Jinlong Li, Guang Li, Long Chen, et al.
- **Alias:** Xiaomi OneVL: One-Step Latent Reasoning and Planning with Vision-Language Explanation

## Core Contribution

OneVL proposes a latency-oriented vision-language-action framework for autonomous driving that compresses multi-step reasoning into compact latent tokens. Instead of generating long textual chain-of-thought at inference time, the model learns latent reasoning representations during training and then uses them in a single parallel prefill step at inference. This aims to retain the benefits of explicit reasoning while approaching answer-only latency.

The paper is relevant to [[concepts/latent-reasoning]], [[concepts/chain-of-thought-compression]], [[concepts/multimodal-reasoning]], [[concepts/vision-language-action-models]], [[concepts/test-time-compute-control]], and [[concepts/autonomous-driving-planning]].

## Problem Setting

Vision-language-action autonomous-driving systems often need to interpret scenes, reason about agents and future motion, and produce driving decisions or explanations. Textual chain-of-thought can improve interpretability and reasoning quality, but it introduces substantial inference latency because tokens are generated sequentially.

OneVL targets this bottleneck by replacing slow text reasoning at inference with learned latent reasoning tokens. These tokens are trained to carry information that supports:

- trajectory planning,
- language explanation,
- visual future prediction,
- and final driving decisions.

This creates a distinction between **training-time explicit reasoning supervision** and **inference-time latent reasoning execution**, linking the work to [[concepts/reasoning-efficiency]] and [[concepts/latent-planning]].

## Method Overview

OneVL uses a training pipeline that aligns latent tokens with multiple supervision signals. The key idea is that compact latent representations can be shaped by auxiliary decoders, then reused without those decoders at inference.

### Latent Reasoning Tokens

The model introduces latent tokens intended to encode reasoning and planning state. These are not generated as natural language during deployment. Instead, they are computed in parallel and then used by the downstream model to produce the final output.

This differs from:

- **Textual CoT:** explicit natural-language reasoning generated token by token.
- **Continuous latent reasoning:** hidden internal representations without necessarily discrete token structure.
- **Discrete abstract tokens:** compact token-like reasoning carriers, as used by OneVL.
- **Looped recurrence or memory blocks:** repeated inference-time computation over a state.
- **Dynamic reasoning-depth control:** methods that vary compute according to task difficulty.

OneVL most directly fits [[concepts/discrete-latent-reasoning-tokens]] and [[concepts/chain-of-thought-compression]].

### Language Decoder Supervision

During training, a language decoder reconstructs textual chain-of-thought from the latent tokens. This encourages the latent tokens to preserve reasoning information that would otherwise appear in explicit explanations.

At inference, this decoder is discarded, so the model does not pay the sequential generation cost of verbose reasoning text. This makes OneVL an example of [[concepts/distillation-from-chain-of-thought]] and [[concepts/inference-time-decoder-removal]].

### Visual World-Model Decoder

A visual decoder predicts future-frame tokens from the same latent representations. This auxiliary objective encourages the latents to encode predictive scene dynamics, not merely linguistic rationales.

This connects OneVL to [[concepts/world-models]], [[concepts/future-frame-prediction]], and [[concepts/multimodal-planning-supervision]]. In autonomous driving, future visual prediction can help align latent reasoning with road-agent dynamics and planning-relevant context.

### Trajectory and Planning Alignment

The training objective also aligns the latent reasoning pathway with trajectory planning. This means the latent tokens are not only explanatory but are optimized to support action-relevant outputs.

This is important because a latent that reconstructs plausible language is not necessarily useful for planning. OneVL therefore combines explanation, visual prediction, and trajectory objectives to produce latents that support both interpretability and control.

## Inference-Time Design

At inference time, OneVL discards the auxiliary language and visual decoders. The latent tokens are prefilled in one parallel pass, and the system generates the final answer or planning output without producing long chain-of-thought.

This design is intended to provide:

- reduced latency,
- answer-only style inference cost,
- preserved reasoning capacity,
- and improved or maintained task accuracy.

The approach is closely related to [[concepts/test-time-compute-control]], but it differs from dynamic compute methods because the paper emphasizes a fixed one-step latent reasoning mechanism rather than adaptive recurrence or variable-depth deliberation.

## Key Ideas

- **Reasoning can be supervised without being generated at inference.** Textual CoT is used as a training signal, not necessarily as a deployment artifact.
- **Latent tokens can act as compressed reasoning carriers.** They provide a compact substitute for long textual rationales.
- **Multimodal auxiliary supervision improves latent quality.** Language reconstruction and future-frame prediction shape latents toward both explanation and world modeling.
- **Planning requires action-aligned latent representations.** OneVL connects latent reasoning to trajectory objectives rather than treating explanation as a standalone task.
- **Latency matters for embodied and driving systems.** Sequential reasoning text is costly in real-time settings, motivating one-step latent prefill.

## Findings and Claims

Based on the abstract digest, OneVL claims that its one-step latent reasoning approach can preserve or improve accuracy while reducing inference latency compared with explicit chain-of-thought generation. The auxiliary decoders provide training-time supervision, but are removed during inference to keep deployment efficient.

The main claimed benefit is not simply compression, but a practical tradeoff: retain reasoning-like behavior and explanation-aligned representations while operating closer to answer-only latency.

## Relationship to Broader Concepts

OneVL should be linked with existing or future concept pages on:

- [[concepts/latent-reasoning]] — reasoning performed in hidden or compact latent representations.
- [[concepts/chain-of-thought-compression]] — converting verbose textual reasoning into shorter latent or symbolic forms.
- [[concepts/multimodal-reasoning]] — integrating language, vision, and action objectives.
- [[concepts/vision-language-action-models]] — models that map perceptual-language context to actions or plans.
- [[concepts/world-models]] — predictive models of future environment states.
- [[concepts/autonomous-driving-planning]] — trajectory and decision planning in driving contexts.
- [[concepts/reasoning-efficiency]] — reducing latency and token cost of reasoning systems.
- [[concepts/test-time-compute-control]] — controlling inference-time reasoning cost, though OneVL uses a one-step rather than adaptive-depth strategy.

## Distinctions to Preserve

When synthesizing OneVL with related papers, keep these distinctions explicit:

1. **Textual CoT vs. latent reasoning:** OneVL uses textual CoT as supervision, not as the final inference-time reasoning trace.
2. **Continuous hidden states vs. discrete latent tokens:** OneVL emphasizes compact latent tokens that can be prefilled in parallel.
3. **Static one-step inference vs. recurrent deliberation:** OneVL does not appear to rely on looped recurrence at inference.
4. **World-model supervision vs. language-only distillation:** The visual future-prediction decoder gives the latent tokens scene-dynamics pressure.
5. **Explanation vs. planning:** The model is trained for both explainability and trajectory/action relevance.

## Open Questions

- How much of the performance gain comes from language CoT reconstruction versus visual world-model supervision?
- Are the learned latent tokens interpretable or only indirectly explainable through the discarded decoder?
- How robust is one-step latent reasoning under rare or safety-critical driving scenarios?
- Can latent token count be dynamically adjusted for harder scenes?
- How does OneVL compare with recurrent, memory-based, or adaptive test-time compute methods for embodied reasoning?

## Takeaway

OneVL is a compact-latent-reasoning approach for autonomous-driving VLA systems. It trains latent tokens with language, visual future-prediction, and trajectory objectives, then removes auxiliary decoders at inference so reasoning can be executed in one parallel step rather than through slow textual chain-of-thought generation.

## Related Concepts
- [[concepts/chain-of-thought-reasoning]]
- [[concepts/closed-loop-distillation]]
- [[concepts/hardware-efficient-robot-inference]]
- [[concepts/world-action-models]]
- [[concepts/vision-language-models]]
- [[concepts/selective-language-activation]]
- [[concepts/omnimodal-world-models]]
- [[concepts/temporal-predictive-structure]]
- [[concepts/embodied-ai]]
- [[concepts/staged-vlm-to-vla-bridging]]
- [[concepts/learning-predictive-control]]
- [[concepts/traffic-intention-prediction]]
