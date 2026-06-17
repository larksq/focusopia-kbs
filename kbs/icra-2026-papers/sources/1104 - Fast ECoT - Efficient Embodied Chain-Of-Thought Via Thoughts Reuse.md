---
doc_type: source
venue: ICRA 2026
paper_index: 1104
---

# 1104. Fast ECoT: Efficient Embodied Chain-Of-Thought Via Thoughts Reuse

## Provenance

- arXiv: http://arxiv.org/abs/2506.07639v2
- PDF: https://arxiv.org/pdf/2506.07639v2
- Authors: Zhekai Duan, Yuan Zhang, Shikai Geng, Gaowen Liu, Joschka Boedecker, Chris Xiaoxuan Lu
- Local PDF: not downloaded

## Linked summary

- [[summaries/1104 - Fast ECoT - Efficient Embodied Chain-Of-Thought Via Thoughts Reuse]]

## Concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/high-level|High Level]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]

## Abstract

Embodied Chain-of-Thought (ECoT) reasoning enhances vision-language-action (VLA) models by improving
performance and interpretability through intermediate reasoning steps. However, its sequential
autoregressive token generation introduces significant inference latency, limiting real-time
deployment. We propose Fast ECoT, an inference-time acceleration method that exploits the structured
and repetitive nature of ECoT to (1) cache and reuse high-level reasoning across timesteps and (2)
parallelise the generation of modular reasoning steps. Additionally, we introduce an asynchronous
scheduler that decouples reasoning from action decoding, further boosting responsiveness. Fast ECoT
requires no model changes or additional training and integrates easily into existing VLA pipelines.
Experiments in both simulation (LIBERO) and real-world robot tasks show up to a 7.5% reduction in
latency with comparable or improved task success rate and reasoning faithfulness, bringing ECoT
policies closer to practical real-time deployment.

