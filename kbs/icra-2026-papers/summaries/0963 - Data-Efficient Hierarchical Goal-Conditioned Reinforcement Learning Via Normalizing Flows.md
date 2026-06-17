---
doc_type: short
full_text: sources/0963 - Data-Efficient Hierarchical Goal-Conditioned Reinforcement Learning Via Normalizing Flows.md
---

# 0963. Data-Efficient Hierarchical Goal-Conditioned Reinforcement Learning Via Normalizing Flows

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Data-Efficient Hierarchical Goal-Conditioned Reinforcement Learning Via Normalizing Flows
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.11142v1
- PDF: https://arxiv.org/pdf/2602.11142v1

## Abstract-backed summary

Hierarchical goal-conditioned reinforcement learning (H-GCRL) provides a powerful framework for
tackling complex, long-horizon tasks by decomposing them into structured subgoals. However, its
practical adoption is hindered by poor data efficiency and limited policy expressivity, especially
in offline or data-scarce regimes. In this work, Normalizing flow-based hierarchical implicit
Q-learning (NF-HIQL), a novel framework that replaces unimodal gaussian policies with expressive
normalizing flow policies at both the high- and low-levels of the hierarchy is introduced. This
design enables tractable log-likelihood computation, efficient sampling, and the ability to model
rich multimodal behaviors. New theoretical guarantees are derived, including explicit KL-divergence
bounds for Real-valued non-volume preserving (RealNVP) policies and PAC-style sample efficiency
results, showing that NF-HIQL preserves stability while improving generalization. Empirically,
NF-HIQL is evaluted across diverse long-horizon tasks in locomotion, ball-dribbling, and multi-step
manipulation from OGBench. NF-HIQL consistently outperforms prior goal-conditioned and hierarchical
baselines, demonstrating superior robustness under limited data and highlighting the potential of
flow-based architectures for scalable, data-efficient hierarchical reinforcement learning.

## Key concepts

- [[concepts/achieving-this-goal|Achieving This Goal]]
- [[concepts/horizon-tasks|Horizon Tasks]]
- [[concepts/long-horizon|Long Horizon]]
- [[concepts/long-horizon-tasks|Long Horizon Tasks]]

## Source note

- [[sources/0963 - Data-Efficient Hierarchical Goal-Conditioned Reinforcement Learning Via Normalizing Flows]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Shaswat Garg, Matin Moezzi, Brandon Da Silva

