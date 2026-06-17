---
sources: [summaries/functional-synthesis-embodied-agents.md, summaries/dream-rich-robot-manipulation.md, summaries/aha-wam-context-routing.md, summaries/c3ache-chunk-cache.md]
brief: Inference-time reuse of intermediate computation across adjacent chunks.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2047
focusopia_cluster_tags:
  - focusopia/cluster/cross-chunk-caching-2047
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/cross-chunk-caching-2047
---

# Cross-Chunk Caching

## Definition

Cross-chunk caching is an inference-time optimization that reuses intermediate computation from one sequence chunk to the next, rather than only caching within a single chunk. It is especially useful in long-horizon generation, control, or synthesis settings where consecutive chunks are highly correlated.

## Core idea

Many systems process outputs in chunks, with each chunk requiring repeated computation across denoising or generation steps. Traditional caching methods usually save work only inside a single chunk. Cross-chunk caching extends that idea by identifying redundancy **between adjacent chunks** and reusing what was already computed when the next chunk is similar enough.

In robotics and embodied AI, this matters because smooth actions and control programs often evolve gradually over time. When behavior changes slowly, intermediate signals, latent states, or code structure can remain strongly correlated across chunks, making them good candidates for reuse.

## Why it matters

Cross-chunk caching can reduce wall-clock latency without changing the model itself. This makes it attractive for deployment settings where retraining is expensive or impossible, but speed is critical.

The source document [[summaries/c3ache-chunk-cache]] shows this clearly in the context of [[concepts/world-action-models]]: the C$^3$ache method caches residuals across inference chunks at the same denoising step, achieving large speedups with minimal quality loss.

The document [[summaries/functional-synthesis-embodied-agents]] extends this idea into **code-policy synthesis** for embodied agents. There, FCGraft reuses validated function skeletons together with their prompt-level Transformer key-value caches, then performs **stitching** and **patching** to assemble a new policy with minimal additional decoding. Although FCGraft operates at the level of code functions rather than diffusion chunks, it follows the same fundamental principle: reuse previously computed intermediate state across neighboring synthesis units to accelerate inference while preserving quality.

## Core mechanisms

### 1. Chunk-to-chunk reuse
A previous inference segment provides computation that can be carried into the next segment when the new input remains structurally similar.

### 2. State or residual reuse
The reusable artifact may be a latent state, residual representation, cached attention history, or other intermediate computation.

### 3. Local adaptation
When the next chunk is not identical, the system updates only the necessary portion instead of recomputing everything.

### 4. Structure-aware synthesis
In code-generation settings, this can mean reusing validated function scaffolds and adapting only task-specific arguments, constraints, or safety logic, as in [[summaries/functional-synthesis-embodied-agents]].

## Key characteristics

- **Inference-time only**: no training or finetuning required
- **Chunk-aware**: works across sequential segments of a longer inference process
- **Reuse-based**: leverages similarity in intermediate states, residuals, or cached control structure
- **Best for smooth sequences**: most effective when neighboring chunks have correlated dynamics
- **Latency-focused**: designed to improve total wall-clock runtime
- **Robustness-preserving**: can reduce errors by reusing validated structure rather than regenerating everything

## Related ideas

- [[concepts/inference-caching]] — broader family of methods for reusing intermediate computation
- [[concepts/robot-policy-inference]] — control and action generation settings where chunk reuse can help
- [[concepts/world-action-models]] — a major application area for cross-chunk caching
- [[concepts/fast-wam]] — a backbone or system context where such acceleration is evaluated
- [[concepts/code-policy-synthesis]] — generation of executable policies for embodied agents
- [[concepts/kv-cache-reuse]] — reuse of Transformer attention state across generation steps
- [[concepts/embodied-agents]] — systems that act in the physical or simulated world

## Example from the source

The C$^3$ache paper demonstrates cross-chunk caching by reusing residuals across denoising chunks in a World Action Model. The method is training-free and achieves up to 2.5× faster inference with negligible task degradation.

A related but distinct example appears in [[summaries/functional-synthesis-embodied-agents]]: FCGraft improves embodied-agent code synthesis by grafting validated function-level KV caches and then stitching or patching the remaining code. This yields 18.31% higher task success rate and 2.3× faster policy synthesis compared with RAGCache.

See [[summaries/c3ache-chunk-cache]] for the source-specific summary.

See also: [[summaries/aha-wam-context-routing]]

See also: [[summaries/dream-rich-robot-manipulation]]