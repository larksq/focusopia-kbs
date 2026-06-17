---
doc_type: short
full_text: sources/0700 - RM-RL - Role-Model Reinforcement Learning for Precise Robot Manipulation.md
---

# 0700. RM-RL: Role-Model Reinforcement Learning for Precise Robot Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** RM-RL: Role-Model Reinforcement Learning for Precise Robot Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.15189v2
- PDF: https://arxiv.org/pdf/2510.15189v2

## Abstract-backed summary

Precise robot manipulation is critical for fine-grained applications such as chemical and biological
experiments, where even small errors (e.g., reagent spillage) can invalidate an entire task.
Existing approaches often rely on pre-collected expert demonstrations and train policies via
imitation learning (IL) or offline reinforcement learning (RL). However, obtaining high-quality
demonstrations for precision tasks is difficult and time-consuming, while offline RL commonly
suffers from distribution shifts and low data efficiency. We introduce a Role-Model Reinforcement
Learning (RM-RL) framework that unifies online and offline training in real-world environments. The
key idea is a role-model strategy that automatically generates labels for online training data using
approximately optimal actions, eliminating the need for human demonstrations. RM-RL reformulates
policy learning as supervised training, reducing instability from distribution mismatch and
improving efficiency. A hybrid training scheme further leverages online role-model data for offline
reuse, enhancing data efficiency through repeated sampling. Extensive experiments show that RM-RL
converges faster and more stably than existing RL methods, yielding significant gains in real-world
manipulation: 53% improvement in translation accuracy and 20% in rotation accuracy. Finally, we
demonstrate the successful execution of a challenging task, precisely placing a cell plate onto a
shelf, highlighting the framework's effectiveness where prior methods fail.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/0700 - RM-RL - Role-Model Reinforcement Learning for Precise Robot Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xiangyu Chen, Chuhao Zhou, Yuxi Liu, Jianfei Yang

