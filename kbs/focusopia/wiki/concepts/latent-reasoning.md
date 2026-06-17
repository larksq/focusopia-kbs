---
sources: [summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation.md]
brief: Reasoning performed in compact internal representations instead of explicit text.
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

# Latent Reasoning

Latent reasoning is the use of compact internal representations to carry out reasoning steps without explicitly generating those steps as natural-language text. Instead of producing a visible chain-of-thought token by token, a model encodes deliberation into hidden states, latent vectors, or abstract latent tokens that condition the final answer, plan, or action.

This concept is central to [[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]], where OneVL trains latent tokens to support autonomous-driving reasoning and planning while avoiding the inference latency of long textual explanations.

## Core Idea

In conventional chain-of-thought prompting, a model generates intermediate reasoning in text before producing an answer. This can improve accuracy and interpretability, but it is expensive because text tokens are generated sequentially.

Latent reasoning shifts the reasoning process into non-verbal or compressed representations. These representations may be:

- continuous hidden states,
- learned memory vectors,
- discrete abstract reasoning tokens,
- recurrent internal states,
- or compact planning latents.

The goal is to preserve the benefits of reasoning while reducing token cost, latency, or exposure of potentially sensitive reasoning traces.

## OneVL as an Example

OneVL applies latent reasoning to vision-language-action autonomous driving. It compresses reasoning and planning into compact latent tokens trained with multiple objectives:

- a language decoder reconstructs textual chain-of-thought from the latents,
- a visual world-model decoder predicts future-frame tokens,
- trajectory and planning losses align the latents with action-relevant behavior.

At inference time, OneVL discards the auxiliary language and visual decoders. The latent tokens are computed in one parallel prefill step, allowing the model to approach answer-only latency while retaining reasoning-like capacity.

This makes OneVL an example of [[concepts/chain-of-thought-compression]], [[concepts/reasoning-efficiency]], and [[concepts/vision-language-action-models]].

## Why It Matters

Latent reasoning is especially important when explicit reasoning is too slow or impractical. In autonomous driving, robotics, and other embodied systems, decisions must be produced quickly. Long textual deliberation can be unsuitable for real-time deployment.

Latent reasoning offers a possible compromise:

- use rich supervision during training,
- compress intermediate reasoning into compact internal representations,
- avoid generating verbose reasoning at inference,
- and preserve task performance or planning quality.

## Distinctions

Latent reasoning should not be conflated with all hidden computation inside neural networks. The important distinction is that the latent representation is intentionally trained or structured to perform reasoning-like work.

Related but distinct ideas include:

- [[concepts/chain-of-thought-compression]] — compressing explicit textual reasoning into shorter internal forms.
- [[concepts/discrete-latent-reasoning-tokens]] — using token-like latent units as reasoning carriers.
- [[concepts/world-models]] — learning predictive representations of future environment states.
- [[concepts/test-time-compute-control]] — adjusting inference-time reasoning cost or depth.
- [[concepts/multimodal-reasoning]] — combining language, vision, and action signals.

## Open Questions

Key research questions include:

- How interpretable are latent reasoning states?
- Can latent reasoning reliably replace explicit chain-of-thought in safety-critical tasks?
- Should latent reasoning depth be fixed or dynamically adjusted?
- How should latent reasoning be evaluated when intermediate steps are not visible?
- Can language, visual prediction, and action objectives be balanced without producing misleading explanations?

## Takeaway

Latent reasoning is a strategy for moving deliberation from visible text into compact internal representations. In OneVL, this enables one-step reasoning and planning for autonomous-driving tasks while reducing the latency associated with explicit chain-of-thought generation.