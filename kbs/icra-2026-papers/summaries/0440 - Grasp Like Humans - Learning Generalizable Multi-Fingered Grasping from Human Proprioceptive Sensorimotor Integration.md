---
doc_type: short
full_text: sources/0440 - Grasp Like Humans - Learning Generalizable Multi-Fingered Grasping from Human Proprioceptive Sensorimotor Integration.md
---

# 0440. Grasp Like Humans: Learning Generalizable Multi-Fingered Grasping from Human Proprioceptive Sensorimotor Integration

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Grasp Like Humans: Learning Generalizable Multi-Fingered Grasping from Human Proprioceptive Sensorimotor Integration
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.08354v1
- PDF: https://arxiv.org/pdf/2509.08354v1

## Abstract-backed summary

Tactile and kinesthetic perceptions are crucial for human dexterous manipulation, enabling reliable
grasping of objects via proprioceptive sensorimotor integration. For robotic hands, even though
acquiring such tactile and kinesthetic feedback is feasible, establishing a direct mapping from this
sensory feedback to motor actions remains challenging. In this paper, we propose a novel
glove-mediated tactile-kinematic perception-prediction framework for grasp skill transfer from human
intuitive and natural operation to robotic execution based on imitation learning, and its
effectiveness is validated through generalized grasping tasks, including those involving deformable
objects. Firstly, we integrate a data glove to capture tactile and kinesthetic data at the joint
level. The glove is adaptable for both human and robotic hands, allowing data collection from
natural human hand demonstrations across different scenarios. It ensures consistency in the raw data
format, enabling evaluation of grasping for both human and robotic hands. Secondly, we establish a
unified representation of multi-modal inputs based on graph structures with polar coordinates. We
explicitly integrate the morphological differences into the designed representation, enhancing the
compatibility across different demonstrators and robotic hands. Furthermore, we introduce the
Tactile-Kinesthetic Spatio-Temporal Graph Networks (TK-STGN), which leverage multidimensional
subgraph convolutions and attention-based LSTM layers to extract spatio-temporal features from graph
inputs to predict node-based states for each hand joint. These predictions are then mapped to final
commands through a force-position hybrid mapping.

## Key concepts

- [[concepts/dexterous-grasping|Dexterous Grasping]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/multi-modal|Multi Modal]]
- [[concepts/remains-challenging|Remains Challenging]]

## Source note

- [[sources/0440 - Grasp Like Humans - Learning Generalizable Multi-Fingered Grasping from Human Proprioceptive Sensorimotor Integration]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ce Guo, Xieyuanli Chen, Zhiwen Zeng, Zirui Guo, Yihong Li, Haoran Xiao, Dewen Hu, Huimin Lu

