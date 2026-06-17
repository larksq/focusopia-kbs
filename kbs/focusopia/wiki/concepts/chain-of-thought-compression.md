---
sources: [summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation.md]
brief: Compressing verbose reasoning traces into compact representations for faster inference.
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

# Chain-of-Thought Compression

## Definition

Chain-of-thought compression is the practice of converting long, explicit reasoning traces into shorter representations that preserve task-relevant reasoning while reducing inference cost. These compressed representations may be latent tokens, hidden states, abstract symbolic steps, summaries, or distilled intermediate features.

The goal is to retain the benefits of step-by-step reasoning without requiring a model to generate a long textual chain-of-thought at deployment time.

## Why It Matters

Textual chain-of-thought can improve reasoning quality and interpretability, but it is expensive because language tokens are generated sequentially. In latency-sensitive domains such as [[concepts/autonomous-driving-planning]], robotics, and other [[concepts/vision-language-action-models]], this cost can make explicit reasoning impractical.

Chain-of-thought compression addresses this tradeoff by separating:

- **training-time reasoning supervision**, where explicit explanations or rationales can shape the model; from
- **inference-time reasoning execution**, where the model uses compact internal representations instead of generating full rationales.

This links the concept to [[concepts/reasoning-efficiency]], [[concepts/latent-reasoning]], and [[concepts/test-time-compute-control]].

## Example: OneVL

In [[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]], OneVL uses chain-of-thought compression for autonomous-driving vision-language-action reasoning.

OneVL trains compact latent tokens to carry information that would otherwise be expressed as textual chain-of-thought. During training, a language decoder reconstructs text CoT from these latent tokens, encouraging the latents to encode explanation-relevant reasoning. A visual world-model decoder also predicts future-frame tokens, encouraging the same latent space to capture scene dynamics. Trajectory objectives further align the latents with planning behavior.

At inference time, OneVL discards the auxiliary decoders and precomputes the latent tokens in one parallel pass. This allows the system to approach answer-only latency while still benefiting from training-time reasoning and explanation supervision.

## Key Mechanisms

### Distillation from Textual Reasoning

A model can learn from explicit textual rationales during training, then internalize that structure into compact states. This is often related to [[concepts/distillation-from-chain-of-thought]].

### Latent Reasoning Tokens

Instead of outputting reasoning in natural language, the model may use latent tokens as compressed carriers of intermediate reasoning. In OneVL, these tokens are discrete or token-like representations that can be prefetched in parallel, connecting the method to [[concepts/discrete-latent-reasoning-tokens]].

### Auxiliary Decoder Removal

A language decoder may be used only during training to force latent states to preserve explanation information. At inference, the decoder can be removed to avoid generating long rationales. OneVL uses this pattern, making it relevant to [[concepts/inference-time-decoder-removal]].

### Multimodal Compression

Compression does not need to be language-only. OneVL combines textual CoT reconstruction with visual future prediction and trajectory planning, making its compressed reasoning useful for [[concepts/multimodal-reasoning]] and [[concepts/world-models]].

## Distinctions

Chain-of-thought compression should be distinguished from related ideas:

- **Textual CoT:** explicit natural-language reasoning generated at inference.
- **Latent reasoning:** reasoning performed inside hidden or compact representations.
- **Reasoning summaries:** shorter natural-language rationales, still generated as text.
- **Recurrent deliberation:** repeated inference-time loops over hidden state.
- **Dynamic compute control:** varying the amount of reasoning depending on task difficulty.

OneVL is specifically a one-step latent compression approach, not a recurrent or dynamically depth-adjusted inference method.

## Benefits

- Reduces token generation latency.
- Preserves some benefits of explicit reasoning supervision.
- Can support real-time or near-real-time decision systems.
- Allows training-time explanations without requiring deployment-time rationale exposure.
- Can combine language, visual, and action objectives in one compressed representation.

## Risks and Open Questions

- Compressed reasoning may be less interpretable than explicit CoT.
- Latent tokens may encode spurious or incomplete reasoning.
- It may be difficult to verify whether compressed representations preserve safety-critical reasoning.
- Fixed compression may underperform on unusually hard examples that need deeper deliberation.
- Removing the decoder at inference can reduce direct access to explanations unless a separate explanation pathway is retained.

## Related Concepts

- [[concepts/latent-reasoning]]
- [[concepts/reasoning-efficiency]]
- [[concepts/test-time-compute-control]]
- [[concepts/multimodal-reasoning]]
- [[concepts/vision-language-action-models]]
- [[concepts/world-models]]
- [[concepts/autonomous-driving-planning]]
- [[concepts/distillation-from-chain-of-thought]]