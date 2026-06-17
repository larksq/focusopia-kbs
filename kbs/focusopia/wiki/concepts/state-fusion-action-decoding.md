---
sources: [summaries/light-wam-state-fusion.md]
brief: Action decoding that fuses multi-layer state features with learned-query pooling.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2089
focusopia_cluster_tags:
  - focusopia/cluster/state-fusion-action-decoding-2089
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/state-fusion-action-decoding-2089
---

# State-Fusion Action Decoding

## Overview
State-fusion action decoding is an action-prediction design pattern where a robot policy collects adapted state features from multiple backbone layers, fuses them with a learned-query pooling mechanism, and predicts action chunks in a single forward pass. In the Light-WAM paper, this serves as an efficient alternative to heavy generative action experts while still leveraging rich visual representations from a world action model.

## Core idea
Instead of decoding actions only from the final representation of a backbone, state-fusion decoding:
- reads **state features from multiple layers**,
- **adapts** those features into a form suitable for control,
- **fuses** them using **learned queries**,
- and outputs **action chunks** directly.

This gives the policy access to both low-level and high-level information, which can improve robustness and task relevance without requiring a large decoder.

## How it appears in Light-WAM
In [[summaries/light-wam-state-fusion]], Light-WAM introduces the `StateFusionActionExpert` as the action head for its efficient world action model. The paper describes it as:
- reading adapted states from multiple backbone layers,
- combining them through learned-query pooling,
- and producing action chunks in one forward pass.

This is paired with a compact video backbone and latent future-video supervision, making the overall system both efficient and deployable.

## Why it matters
State-fusion action decoding is important because it addresses a common tradeoff in robot learning:
- **Generative decoders** can be expressive but expensive.
- **Simple heads** are efficient but may miss useful temporal structure.

State-fusion decoding tries to keep the best of both: it uses structured multi-layer state information while remaining lightweight enough for fast inference and lower memory use.

## Design characteristics
- **Multi-layer feature access**: uses representations from several backbone depths.
- **Learned-query pooling**: lets the model aggregate state information flexibly.
- **Chunked action prediction**: predicts sequences of actions rather than a single step.
- **Single-pass inference**: avoids iterative or autoregressive decoding overhead.
- **Efficiency-oriented**: designed for low latency and practical deployment.

## Related concepts
- [[summaries/light-wam-state-fusion]]
- [[world action model]]
- [[robot manipulation]]
- [[closed-loop policy]]
- [[latent video supervision]]
- [[efficient robot policy learning]]