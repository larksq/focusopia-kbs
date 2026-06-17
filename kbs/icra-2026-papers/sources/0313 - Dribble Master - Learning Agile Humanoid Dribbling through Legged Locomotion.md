---
doc_type: source
venue: ICRA 2026
paper_index: 313
---

# 0313. Dribble Master: Learning Agile Humanoid Dribbling through Legged Locomotion

## Provenance

- arXiv: http://arxiv.org/abs/2505.12679v3
- PDF: https://arxiv.org/pdf/2505.12679v3
- Authors: Zhuoheng Wang, Jinyin Zhou, Qi Wu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0313 - Dribble Master - Learning Agile Humanoid Dribbling through Legged Locomotion]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/methods-often|Methods Often]]

## Abstract

Humanoid soccer dribbling is a highly challenging task that demands dexterous ball manipulation
while maintaining dynamic balance. Traditional rule-based methods often struggle to achieve accurate
ball control due to their reliance on fixed walking patterns and limited adaptability to real-time
ball dynamics. To address these challenges, we propose a two-stage curriculum learning framework
that enables a humanoid robot to acquire dribbling skills without explicit dynamics or predefined
trajectories. In the first stage, the robot learns basic locomotion skills; in the second stage, we
fine-tune the policy for agile dribbling maneuvers. We further introduce a virtual camera model in
simulation that simulates the field of view and perception constraints of the real robot, enabling
realistic ball perception during training. We also design heuristic rewards to encourage active
sensing, promoting a broader visual range for continuous ball perception. The policy is trained in
simulation and successfully transferred to a physical humanoid robot. Experiment results demonstrate
that our method enables effective ball manipulation, achieving flexible and visually appealing
dribbling behaviors across multiple environments. This work highlights the potential of
reinforcement learning in developing agile humanoid soccer robots. Additional details and videos are
available at https://zhuoheng0910.github.io/dribble-master/.

