---
doc_type: source
venue: ICRA 2026
paper_index: 378
---

# 0378. MTIL: Encoding Full History with Mamba for Temporal Imitation Learning

## Provenance

- arXiv: http://arxiv.org/abs/2505.12410v3
- PDF: https://arxiv.org/pdf/2505.12410v3
- Authors: Yulin Zhou, Yuankai Lin, Fanzhe Peng, Jiahui Chen, Kaiji Huang, Hua Yang, Zhouping Yin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0378 - MTIL - Encoding Full History with Mamba for Temporal Imitation Learning]]

## Concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/have-achieved|Have Achieved]]
- [[concepts/high-dimensional|High Dimensional]]
- [[concepts/long-horizon-tasks|Long Horizon Tasks]]

## Abstract

Standard imitation learning (IL) methods have achieved considerable success in robotics, yet often
rely on the Markov assumption, which falters in long-horizon tasks where history is crucial for
resolving perceptual ambiguity. This limitation stems not only from a conceptual gap but also from a
fundamental computational barrier: prevailing architectures like Transformers are often constrained
by quadratic complexity, rendering the processing of long, high-dimensional observation sequences
infeasible. To overcome this dual challenge, we introduce Mamba Temporal Imitation Learning (MTIL).
Our approach represents a new paradigm for robotic learning, which we frame as a practical synthesis
of World Model and Dynamical System concepts. By leveraging the linear-time recurrent dynamics of
State Space Models (SSMs), MTIL learns an implicit, action-oriented world model that efficiently
encodes the entire trajectory history into a compressed, evolving state. This allows the policy to
be conditioned on a comprehensive temporal context, transcending the confines of Markovian
approaches. Through extensive experiments on simulated benchmarks (ACT, Robomimic, LIBERO) and on
challenging real-world tasks, MTIL demonstrates superior performance against SOTA methods like ACT
and Diffusion Policy, particularly in resolving long-term temporal ambiguities. Our findings not
only affirm the necessity of full temporal context but also validate MTIL as a powerful and a
computationally feasible approach for learning long-horizon, non-Markovian behaviors from
high-dimensional observations.

