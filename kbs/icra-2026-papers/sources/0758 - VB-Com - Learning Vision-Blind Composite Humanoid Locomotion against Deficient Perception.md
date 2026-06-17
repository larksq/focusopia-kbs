---
doc_type: source
venue: ICRA 2026
paper_index: 758
---

# 0758. VB-Com: Learning Vision-Blind Composite Humanoid Locomotion against Deficient Perception

## Provenance

- arXiv: http://arxiv.org/abs/2502.14814v2
- PDF: https://arxiv.org/pdf/2502.14814v2
- Authors: Junli Ren, Tao Huang, Huayi Wang, Zirui Wang, Qingwei Ben, Junfeng Long, Yanchao Yang, Jiangmiao Pang, Ping Luo
- Local PDF: not downloaded

## Linked summary

- [[summaries/0758 - VB-Com - Learning Vision-Blind Composite Humanoid Locomotion against Deficient Perception]]

## Concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]

## Abstract

The performance of legged locomotion is closely tied to the accuracy and comprehensiveness of state
observations. Blind policies, which rely solely on proprioception, are considered highly robust due
to the reliability of proprioceptive observations. However, these policies significantly limit
locomotion speed and often require collisions with the terrain to adapt. In contrast, Vision
policies allows the robot to plan motions in advance and respond proactively to unstructured
terrains with an online perception module. However, perception is often compromised by noisy
real-world environments, potential sensor failures, and the limitations of current simulations in
presenting dynamic or deformable terrains. Humanoid robots, with high degrees of freedom and
inherently unstable morphology, are particularly susceptible to misguidance from deficient
perception, which can result in falls or termination on challenging dynamic terrains. To leverage
the advantages of both vision and blind policies, we propose VB-Com, a composite framework that
enables humanoid robots to determine when to rely on the vision policy and when to switch to the
blind policy under perceptual deficiency. We demonstrate that VB-Com effectively enables humanoid
robots to traverse challenging terrains and obstacles despite perception deficiencies caused by
dynamic terrains or perceptual noise.

