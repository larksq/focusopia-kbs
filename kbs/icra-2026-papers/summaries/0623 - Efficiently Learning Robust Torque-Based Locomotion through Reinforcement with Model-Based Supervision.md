---
doc_type: short
full_text: sources/0623 - Efficiently Learning Robust Torque-Based Locomotion through Reinforcement with Model-Based Supervision.md
---

# 0623. Efficiently Learning Robust Torque-Based Locomotion through Reinforcement with Model-Based Supervision

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Efficiently Learning Robust Torque-Based Locomotion through Reinforcement with Model-Based Supervision
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.16109v1
- PDF: https://arxiv.org/pdf/2601.16109v1

## Abstract-backed summary

We propose a control framework that integrates model-based bipedal locomotion with residual
reinforcement learning (RL) to achieve robust and adaptive walking in the presence of real-world
uncertainties. Our approach leverages a model-based controller, comprising a Divergent Component of
Motion (DCM) trajectory planner and a whole-body controller, as a reliable base policy. To address
the uncertainties of inaccurate dynamics modeling and sensor noise, we introduce a residual policy
trained through RL with domain randomization. Crucially, we employ a model-based oracle policy,
which has privileged access to ground-truth dynamics during training, to supervise the residual
policy via a novel supervised loss. This supervision enables the policy to efficiently learn
corrective behaviors that compensate for unmodeled effects without extensive reward shaping. Our
method demonstrates improved robustness and generalization across a range of randomized conditions,
offering a scalable solution for sim-to-real transfer in bipedal locomotion.

## Key concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/that-integrates|That Integrates]]
- [[concepts/whole-body|Whole Body]]

## Source note

- [[sources/0623 - Efficiently Learning Robust Torque-Based Locomotion through Reinforcement with Model-Based Supervision]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yashuai Yan, Tobias Egle, Christian Ott, Dongheui Lee

