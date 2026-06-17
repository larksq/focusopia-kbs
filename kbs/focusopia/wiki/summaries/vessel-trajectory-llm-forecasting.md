---
doc_type: short
full_text: sources/vessel-trajectory-llm-forecasting.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2249
focusopia_cluster_tags:
  - focusopia/cluster/verifiable-rewards-2249
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/gamification-2218
  - focusopia/cluster/verifiable-rewards-2249
---

# Vessel Trajectory LLM Forecasting

## Summary
This paper studies long-horizon maritime forecasting: predicting both vessel trajectories and final destinations over month-scale horizons. It argues that existing deep learning approaches are mostly optimized for short- and mid-term coordinate extrapolation and often degrade on route feasibility and destination correctness when the horizon becomes much longer.

The main contribution is a Maritime LLM post-training framework built around [[concepts/reinforcement-learning-with-verifiable-reward|reinforcement learning with verifiable reward (RLVR)]]. The authors convert AIS-based trajectory histories into semantic text prompts and train reasoning-capable large language models to align with operational forecasting goals. Instead of relying only on generic next-token prediction, the framework uses verification-oriented rewards to encourage physically valid paths, stronger early-stage trajectory supervision, and more reliable destination prediction through hierarchical matching and curriculum learning.

## Key ideas
- **Long-horizon maritime forecasting**: Focuses on 60-day historical vessel trajectories and 30-day prediction horizons.
- **Semantic trajectory representation**: AIS tracks are transformed into text so LLMs can reason over voyage structure rather than only coordinates.
- **RLVR alignment**: Rewards are designed to be verifiable and task-specific, improving consistency with maritime constraints.
- **Destination-aware evaluation**: Destination correctness is handled with hierarchical matching and curriculum learning.
- **Capacity matching matters**: Smaller 4B models outperform larger 8B and 14B variants in the RLVR setting, suggesting that task fit and reward compatibility can matter more than scale alone.

## Findings
- RLVR-trained LLMs outperform zero-shot LLMs and representative deep learning baselines.
- Gains are especially strong on destination-related metrics.
- **LSTM remains a strong baseline** when training data is limited.
- Transformer-style spatio-temporal models generally need larger datasets and richer structured inputs to shine.

## Why it matters
The paper reframes vessel forecasting as a semantic reasoning problem with verifiable objectives, not just numerical regression. That makes it relevant to [[concepts/llm-reasoning]], [[concepts/verifiable-reward]], and broader [[concepts/autonomy-and-verification]] workflows where correctness, feasibility, and operational usefulness matter.

## Takeaway
For long-horizon AIS forecasting, a verifier-aligned LLM trained with RLVR can produce more route-faithful and destination-correct predictions than standard baselines, especially when model size is matched to the task and reward structure.

## Related Concepts
- [[concepts/verifiable-rewards]]
- [[concepts/agent-native-rl]]
- [[concepts/long-horizon-agent-evaluation]]
- [[concepts/verifiable-agent-trajectories]]
- [[concepts/autonomy]]
- [[concepts/vision-language-models]]
- [[concepts/retrieval-guided-learning]]
- [[concepts/self-paced-curriculum-reinforcement-learning]]
