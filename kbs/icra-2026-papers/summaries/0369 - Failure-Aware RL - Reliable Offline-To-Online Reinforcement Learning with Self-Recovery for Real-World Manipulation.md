---
doc_type: short
full_text: sources/0369 - Failure-Aware RL - Reliable Offline-To-Online Reinforcement Learning with Self-Recovery for Real-World Manipulation.md
---

# 0369. Failure-Aware RL: Reliable Offline-To-Online Reinforcement Learning with Self-Recovery for Real-World Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Failure-Aware RL: Reliable Offline-To-Online Reinforcement Learning with Self-Recovery for Real-World Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.07821v1
- PDF: https://arxiv.org/pdf/2601.07821v1

## Abstract-backed summary

Post-training algorithms based on deep reinforcement learning can push the limits of robotic models
for specific objectives, such as generalizability, accuracy, and robustness. However,
Intervention-requiring Failures (IR Failures) (e.g., a robot spilling water or breaking fragile
glass) during real-world exploration happen inevitably, hindering the practical deployment of such a
paradigm. To tackle this, we introduce Failure-Aware Offline-to-Online Reinforcement Learning
(FARL), a new paradigm minimizing failures during real-world reinforcement learning. We create
FailureBench, a benchmark that incorporates common failure scenarios requiring human intervention,
and propose an algorithm that integrates a world-model-based safety critic and a recovery policy
trained offline to prevent failures during online exploration. Extensive simulation and real-world
experiments demonstrate the effectiveness of FARL in significantly reducing IR Failures while
improving performance and generalization during online reinforcement learning post-training. FARL
reduces IR Failures by 73.1% while elevating performance by 11.3% on average during real-world RL
post-training. Videos and code are available at https://failure-aware-rl.github.io.

## Key concepts

- [[concepts/aware-policy|Aware Policy]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/0369 - Failure-Aware RL - Reliable Offline-To-Online Reinforcement Learning with Self-Recovery for Real-World Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Huanyu Li, Kun Lei, Sheng Zang, Kaizhe Hu, Yongyuan Liang, Bo An, Xiaoli Li, Huazhe Xu

