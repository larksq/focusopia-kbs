---
doc_type: short
full_text: sources/1275 - Deep Sensorimotor Control by Imitating Predictive Models of Human Motion.md
---

# 1275. Deep Sensorimotor Control by Imitating Predictive Models of Human Motion

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Deep Sensorimotor Control by Imitating Predictive Models of Human Motion
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.18691v1
- PDF: https://arxiv.org/pdf/2508.18691v1

## Abstract-backed summary

As the embodiment gap between a robot and a human narrows, new opportunities arise to leverage
datasets of humans interacting with their surroundings for robot learning. We propose a novel
technique for training sensorimotor policies with reinforcement learning by imitating predictive
models of human motions. Our key insight is that the motion of keypoints on human-inspired robot
end-effectors closely mirrors the motion of corresponding human body keypoints. This enables us to
use a model trained to predict future motion on human data \emph{zero-shot} on robot data. We train
sensorimotor policies to track the predictions of such a model, conditioned on a history of past
robot states, while optimizing a relatively sparse task reward. This approach entirely bypasses
gradient-based kinematic retargeting and adversarial losses, which limit existing methods from fully
leveraging the scale and diversity of modern human-scene interaction datasets. Empirically, we find
that our approach can work across robots and tasks, outperforming existing baselines by a large
margin. In addition, we find that tracking a human motion model can substitute for carefully
designed dense rewards and curricula in manipulation tasks. Code, data and qualitative results
available at https://jirl-upenn.github.io/track_reward/.

## Key concepts

- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/robot-control|Robot Control]]

## Source note

- [[sources/1275 - Deep Sensorimotor Control by Imitating Predictive Models of Human Motion]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Himanshu Gaurav Singh, Pieter Abbeel, Jitendra Malik, Antonio Loquercio

