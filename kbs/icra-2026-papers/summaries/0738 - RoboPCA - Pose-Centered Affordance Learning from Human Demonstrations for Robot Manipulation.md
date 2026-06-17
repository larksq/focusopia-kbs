---
doc_type: short
full_text: sources/0738 - RoboPCA - Pose-Centered Affordance Learning from Human Demonstrations for Robot Manipulation.md
---

# 0738. RoboPCA: Pose-Centered Affordance Learning from Human Demonstrations for Robot Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** RoboPCA: Pose-Centered Affordance Learning from Human Demonstrations for Robot Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.07691v1
- PDF: https://arxiv.org/pdf/2603.07691v1

## Abstract-backed summary

Understanding spatial affordances -- comprising the contact regions of object interaction and the
corresponding contact poses -- is essential for robots to effectively manipulate objects and
accomplish diverse tasks. However, existing spatial affordance prediction methods mainly focus on
locating the contact regions while delegating the pose to independent pose estimation approaches,
which can lead to task failures due to inconsistencies between predicted contact regions and
candidate poses. In this work, we propose RoboPCA, a pose-centered affordance prediction framework
that jointly predicts task-appropriate contact regions and poses conditioned on instructions. To
enable scalable data collection for pose-centered affordance learning, we devise Human2Afford, a
data curation pipeline that automatically recovers scene-level 3D information and infers
pose-centered affordance annotations from human demonstrations. With Human2Afford, scene depth and
the interaction object's mask are extracted to provide 3D context and object localization, while
pose-centered affordance annotations are obtained by tracking object points within the contact
region and analyzing hand-object interaction patterns to establish a mapping from the 3D hand mesh
to the robot end-effector orientation. By integrating geometry-appearance cues through an RGB-D
encoder and incorporating mask-enhanced features to emphasize task-relevant object regions into the
diffusion-based framework, RoboPCA outperforms baseline methods on image datasets, simulation, and
real robots, and exhibits strong generalization across tasks and categories.

## Key concepts

- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/0738 - RoboPCA - Pose-Centered Affordance Learning from Human Demonstrations for Robot Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhanqi Xiao, Ruiping Wang, Xilin Chen

