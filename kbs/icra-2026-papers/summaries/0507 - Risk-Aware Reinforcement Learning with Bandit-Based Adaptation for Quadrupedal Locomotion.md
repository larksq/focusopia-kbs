---
doc_type: short
full_text: sources/0507 - Risk-Aware Reinforcement Learning with Bandit-Based Adaptation for Quadrupedal Locomotion.md
---

# 0507. Risk-Aware Reinforcement Learning with Bandit-Based Adaptation for Quadrupedal Locomotion

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Risk-Aware Reinforcement Learning with Bandit-Based Adaptation for Quadrupedal Locomotion
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.14338v1
- PDF: https://arxiv.org/pdf/2510.14338v1

## Abstract-backed summary

In this work, we study risk-aware reinforcement learning for quadrupedal locomotion. Our approach
trains a family of risk-conditioned policies using a Conditional Value-at-Risk (CVaR) constrained
policy optimization technique that provides improved stability and sample efficiency. At deployment,
we adaptively select the best performing policy from the family of policies using a multi-armed
bandit framework that uses only observed episodic returns, without any privileged environment
information, and adapts to unknown conditions on the fly. Hence, we train quadrupedal locomotion
policies at various levels of robustness using CVaR and adaptively select the desired level of
robustness online to ensure performance in unknown environments. We evaluate our method in
simulation across eight unseen settings (by changing dynamics, contacts, sensing noise, and terrain)
and on a Unitree Go2 robot in previously unseen terrains. Our risk-aware policy attains nearly twice
the mean and tail performance in unseen environments compared to other baselines and our
bandit-based adaptation selects the best-performing risk-aware policy in unknown terrain within two
minutes of operation.

## Key concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/unknown-environments|Unknown Environments]]

## Source note

- [[sources/0507 - Risk-Aware Reinforcement Learning with Bandit-Based Adaptation for Quadrupedal Locomotion]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yuanhong Zeng, Anushri Dixit

