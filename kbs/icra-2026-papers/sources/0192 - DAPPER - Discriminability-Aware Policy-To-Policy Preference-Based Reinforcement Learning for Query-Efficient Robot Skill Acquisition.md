---
doc_type: source
venue: ICRA 2026
paper_index: 192
---

# 0192. DAPPER: Discriminability-Aware Policy-To-Policy Preference-Based Reinforcement Learning for Query-Efficient Robot Skill Acquisition

## Provenance

- arXiv: http://arxiv.org/abs/2505.06357v4
- PDF: https://arxiv.org/pdf/2505.06357v4
- Authors: Yuki Kadokawa, Jonas Frey, Takahiro Miki, Takamitsu Matsubara, Marco Hutter
- Local PDF: not downloaded

## Linked summary

- [[summaries/0192 - DAPPER - Discriminability-Aware Policy-To-Policy Preference-Based Reinforcement Learning for Query-Efficient Robot Skill Acquisition]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/policy-that|Policy That]]
- [[concepts/robot-policies|Robot Policies]]

## Abstract

Preference-based Reinforcement Learning (PbRL) enables policy learning through simple queries
comparing trajectories from a single policy. While human responses to these queries make it possible
to learn policies aligned with human preferences, PbRL suffers from low query efficiency, as policy
bias limits trajectory diversity and reduces the number of discriminable queries available for
learning preferences. This paper identifies preference discriminability, which quantifies how easily
a human can judge which trajectory is closer to their ideal behavior, as a key metric for improving
query efficiency. To address this, we move beyond comparisons within a single policy and instead
generate queries by comparing trajectories from multiple policies, as training them from scratch
promotes diversity without policy bias. We propose Discriminability-Aware Policy-to-Policy
Preference-Based Efficient Reinforcement Learning (DAPPER), which integrates preference
discriminability with trajectory diversification achieved by multiple policies. DAPPER trains new
policies from scratch after each reward update and employs a discriminator that learns to estimate
preference discriminability, enabling the prioritized sampling of more discriminable queries. During
training, it jointly maximizes the preference reward and preference discriminability score,
encouraging the discovery of highly rewarding and easily distinguishable policies. Experiments in
simulated and real-world legged robot environments demonstrate that DAPPER outperforms previous
methods in query efficiency, particularly under challenging preference discriminability conditions.
A supplementary video that facilitates understanding of the proposed framework and its experimental
results is available at: https://youtu.be/lRwX8FNN8n4

