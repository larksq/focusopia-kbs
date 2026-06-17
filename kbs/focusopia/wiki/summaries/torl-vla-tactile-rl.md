---
doc_type: short
full_text: sources/torl-vla-tactile-rl.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2208
focusopia_cluster_tags:
  - focusopia/cluster/torl-vla-tactile-guided-online-reinforcement-learning-for-contact-rich-manipulat-2208
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/torl-vla-tactile-guided-online-reinforcement-learning-for-contact-rich-manipulat-2208
---

# TORL-VLA: Tactile Guided Online Reinforcement Learning for Contact-Rich Manipulation

## Overview
TORL-VLA proposes a robotics framework that combines [[concepts/vision-language-action-models|vision-language-action (VLA) models]], tactile feedback, and [[concepts/online-reinforcement-learning|online reinforcement learning]] for contact-rich manipulation. The core idea is to move beyond offline-only policies by enabling online adaptation when real-world contact conditions differ from training data.

## Main contribution
The method couples a tactile-derived, wrench-aware VLA policy with a lightweight online RL module that refines the policy’s reference actions during execution. This allows the robot to adapt to changing contact dynamics, reduce inappropriate force application, and improve retry efficiency in tasks that involve difficult physical interaction.

## Key ideas
- **Tactile-guided action prediction**: The system uses tactile feedback to infer wrench-related information and predict both reference actions and future wrench sequences.
- **Online policy refinement**: A separate RL component adjusts the VLA’s proposed actions online rather than relying only on offline-trained behavior.
- **Intervention-aware learning**: To handle mixed data from exploratory policy actions and human interventions, the method introduces an [[concepts/intervention-censoring|intervention-censored critic]]. This prevents the model from incorrectly crediting pre-intervention policy actions for outcomes that were actually caused by human correction.
- **Contact-rich manipulation focus**: The approach is designed for tasks where touch, force, and physical constraints matter more than pure visual reasoning.

## Findings
Real-robot experiments on long-horizon contact-rich tasks show that TORL-VLA improves:
- task success rates at both subtask and full-task levels,
- execution efficiency under time constraints,
- robustness on challenging manipulation tasks compared with strong baselines.

## Evaluated tasks
The paper reports experiments on real robots for tasks such as:
- latch manipulation,
- coffee-cup placement,
- egg handling.

## Why it matters
This work highlights a practical direction for embodied AI systems: combining multimodal perception with online adaptation to handle distribution shift in physical environments. It is especially relevant to [[concepts/robotic-manipulation|robotic manipulation]], [[concepts/tactile-sensing|tactile sensing]], and robust deployment of [[concepts/vision-language-action-models|VLA systems]] in the real world.

## Takeaway
TORL-VLA shows that tactile signals plus online RL can make VLA policies more reliable for contact-rich tasks where offline policies alone struggle to adapt.

## Related Concepts
- [[concepts/intervention-censored-credit-assignment]]
- [[concepts/tactile-sensing-in-robot-control]]
- [[concepts/post-training-for-robot-policies]]
- [[concepts/turn-level-credit-assignment]]
- [[concepts/embodied-ai]]
- [[concepts/whole-body-control]]
- [[concepts/visuotactile-fusion]]
- [[concepts/distribution-shift-robustness]]
- [[concepts/sample-efficient-robot-reinforcement-learning]]
- [[concepts/human-in-the-loop-learning]]
