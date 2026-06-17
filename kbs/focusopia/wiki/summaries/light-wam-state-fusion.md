---
doc_type: short
full_text: sources/light-wam-state-fusion.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2188
focusopia_cluster_tags:
  - focusopia/cluster/light-wam-efficient-world-action-models-with-state-fusion-action-decoding-2188
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/light-wam-efficient-world-action-models-with-state-fusion-action-decoding-2188
---

# Light-WAM: Efficient World Action Models with State-Fusion Action Decoding

## Summary
Light-WAM is a lightweight [[world action model]] for robot manipulation that aims to preserve the benefits of future prediction while reducing the training and inference cost typical of larger generative WAM systems. Its core idea is to combine a compact video backbone with future-video supervision in a downsampled latent space, then decode actions through a dedicated state-fusion module rather than a heavy generative action head.

## Key ideas
- **Future prediction as representation learning**: Like other WAM-style methods, Light-WAM uses future-video supervision to encourage task-relevant temporal representations.
- **Efficiency-first design**: It keeps the model small and deployable by avoiding large generative architectures.
- **Downsampled latent video supervision**: Future-video training is performed in a compressed latent space to reduce computational cost while keeping the representation benefits.
- **State-fusion action decoding**: The proposed [[state fusion]] mechanism, called the `StateFusionActionExpert`, reads adapted states from multiple backbone layers, pools them with learned queries, and predicts action chunks in one forward pass.

## Architecture
Light-WAM separates the video understanding and action prediction roles:
1. A **compact video backbone** encodes observations.
2. Future-video objectives supervise the backbone in latent space.
3. Multiple backbone layers contribute state features.
4. A **learned-query pooling** module fuses those states.
5. The fused representation is decoded into **action chunks** directly.

This design creates an efficient interface between visual representation learning and control, and it avoids the cost of more complex generative action experts.

## Findings reported in the source
- Strong performance on **LIBERO**.
- Usable multi-task performance on **RoboTwin 2.0**.
- Only **0.44B trainable parameters**.
- **72.03 ms inference latency**.
- **4.1 GiB peak GPU memory**.
- Improved training throughput.

## Why it matters
Light-WAM shows that [[robot manipulation]] models can retain the representation-learning advantages of future prediction without paying the full cost of large generative systems. The paper is relevant to the broader direction of [[robot VLA]] and efficient [[physical general intelligence]] systems because it emphasizes deployable closed-loop behavior, multi-task transfer, and lower resource requirements.

## Related concepts
- [[world action model]]
- [[state fusion]]
- [[robot manipulation]]
- [[robot VLA]]
- [[future prediction]]
- [[efficient robot policy learning]]
- [[closed-loop policy]]
- [[latent video supervision]]

## Related Concepts
- [[concepts/world-action-models]]
- [[concepts/state-fusion-action-decoding]]
- [[concepts/hardware-efficient-robot-inference]]
- [[concepts/temporal-block-action-generation]]
- [[concepts/embodied-ai]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/physical-orchestration]]
- [[concepts/portable-robot-inference-runtimes]]
- [[concepts/latent-space-warping]]
- [[concepts/selective-language-activation]]
