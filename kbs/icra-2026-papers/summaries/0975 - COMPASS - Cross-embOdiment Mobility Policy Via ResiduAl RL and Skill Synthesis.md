---
doc_type: short
full_text: sources/0975 - COMPASS - Cross-embOdiment Mobility Policy Via ResiduAl RL and Skill Synthesis.md
---

# 0975. COMPASS: Cross-embOdiment Mobility Policy Via ResiduAl RL and Skill Synthesis

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** COMPASS: Cross-embOdiment Mobility Policy Via ResiduAl RL and Skill Synthesis
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2502.16372v3
- PDF: https://arxiv.org/pdf/2502.16372v3

## Abstract-backed summary

As robots are increasingly deployed in diverse application domains, enabling robust mobility across
different embodiments has become a critical challenge. Classical mobility stacks, though effective
on specific platforms, require extensive per-robot tuning and do not scale easily to new
embodiments. Learning-based approaches, such as imitation learning (IL), offer alternatives, but
face significant limitations on the need for high-quality demonstrations for each embodiment. To
address these challenges, we introduce COMPASS, a unified framework that enables scalable
cross-embodiment mobility using expert demonstrations from only a single embodiment. We first
pre-train a mobility policy on a single robot using IL, combining a world model with a policy model.
We then apply residual reinforcement learning (RL) to efficiently adapt this policy to diverse
embodiments through corrective refinements. Finally, we distill specialist policies into a single
generalist policy conditioned on an embodiment embedding vector. This design significantly reduces
the burden of collecting data while enabling robust generalization across a wide range of robot
designs. Our experiments demonstrate that COMPASS scales effectively across diverse robot platforms
while maintaining adaptability to various environment configurations, achieving a generalist policy
with a success rate approximately 5X higher than the pre-trained IL policy on unseen embodiments,
and further demonstrates zero-shot sim-to-real transfer.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/cross-embodiment|Cross Embodiment]]
- [[concepts/policy-that|Policy That]]

## Source note

- [[sources/0975 - COMPASS - Cross-embOdiment Mobility Policy Via ResiduAl RL and Skill Synthesis]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Wei Liu, Huihua Zhao, Chenran Li, Yuchen Deng, Joydeep Biswas, Soha Pouya, Yan Chang

