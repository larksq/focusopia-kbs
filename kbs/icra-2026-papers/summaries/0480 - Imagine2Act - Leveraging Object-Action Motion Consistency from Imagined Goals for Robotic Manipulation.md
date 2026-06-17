---
doc_type: short
full_text: sources/0480 - Imagine2Act - Leveraging Object-Action Motion Consistency from Imagined Goals for Robotic Manipulation.md
---

# 0480. Imagine2Act: Leveraging Object-Action Motion Consistency from Imagined Goals for Robotic Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Imagine2Act: Leveraging Object-Action Motion Consistency from Imagined Goals for Robotic Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.17125v1
- PDF: https://arxiv.org/pdf/2509.17125v1

## Abstract-backed summary

Relational object rearrangement (ROR) tasks (e.g., insert flower to vase) require a robot to
manipulate objects with precise semantic and geometric reasoning. Existing approaches either rely on
pre-collected demonstrations that struggle to capture complex geometric constraints or generate
goal-state observations to capture semantic and geometric knowledge, but fail to explicitly couple
object transformation with action prediction, resulting in errors due to generative noise. To
address these limitations, we propose Imagine2Act, a 3D imitation-learning framework that
incorporates semantic and geometric constraints of objects into policy learning to tackle
high-precision manipulation tasks. We first generate imagined goal images conditioned on language
instructions and reconstruct corresponding 3D point clouds to provide robust semantic and geometric
priors. These imagined goal point clouds serve as additional inputs to the policy model, while an
object-action consistency strategy with soft pose supervision explicitly aligns predicted
end-effector motion with generated object transformation. This design enables Imagine2Act to reason
about semantic and geometric relationships between objects and predict accurate actions across
diverse tasks. Experiments in both simulation and the real world demonstrate that Imagine2Act
outperforms previous state-of-the-art policies. More visualizations can be found at
https://sites.google.com/view/imagine2act.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0480 - Imagine2Act - Leveraging Object-Action Motion Consistency from Imagined Goals for Robotic Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Liang Heng, Jiadong Xu, Yiwen Wang, Xiaoqi Li, Muhe Cai, Yan Shen, Juan Zhu, Guanghui Ren, Hao Dong

