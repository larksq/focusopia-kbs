---
doc_type: short
full_text: sources/1055 - Accelerating Residual Reinforcement Learning with Uncertainty Estimation.md
---

# 1055. Accelerating Residual Reinforcement Learning with Uncertainty Estimation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Accelerating Residual Reinforcement Learning with Uncertainty Estimation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.17564v2
- PDF: https://arxiv.org/pdf/2506.17564v2

## Abstract-backed summary

Residual Reinforcement Learning (RL) is a popular approach for adapting pretrained policies by
learning a lightweight residual policy that provides corrective actions. While Residual RL is more
sample-efficient than finetuning the entire base policy, existing methods struggle with sparse
rewards and are designed for deterministic base policies. We propose two improvements to Residual RL
that further enhance its sample efficiency and make it suitable for stochastic base policies. First,
we leverage uncertainty estimates of the base policy to focus exploration on regions in which the
base policy is not confident. Second, we propose a simple modification to off-policy residual
learning that allows it to observe base actions and better handle stochastic base policies. We
evaluate our method with both Gaussian-based and Diffusion-based stochastic base policies on tasks
from Robosuite and D4RL, and compare against state-of-the-art finetuning methods, demo-augmented RL
methods, and other residual RL methods. Our algorithm significantly outperforms existing baselines
in a variety of simulation benchmark environments. We also deploy our learned polices in the real
world to demonstrate their robustness with zero-shot sim-to-real transfer. Paper homepage :
lakshitadodeja.github.io/uncertainty-aware-residual-rl/

## Key concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/policy-that|Policy That]]
- [[concepts/state-estimation|State Estimation]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/1055 - Accelerating Residual Reinforcement Learning with Uncertainty Estimation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Lakshita Dodeja, Karl Schmeckpeper, Shivam Vats, Thomas Weng, Mingxi Jia, George Konidaris, Stefanie Tellex

