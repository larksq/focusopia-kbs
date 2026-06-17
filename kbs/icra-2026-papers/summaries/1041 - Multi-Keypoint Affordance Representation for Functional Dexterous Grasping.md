---
doc_type: short
full_text: sources/1041 - Multi-Keypoint Affordance Representation for Functional Dexterous Grasping.md
---

# 1041. Multi-Keypoint Affordance Representation for Functional Dexterous Grasping

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Multi-Keypoint Affordance Representation for Functional Dexterous Grasping
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2502.20018v2
- PDF: https://arxiv.org/pdf/2502.20018v2

## Abstract-backed summary

Functional dexterous grasping requires precise hand-object interaction, going beyond simple
gripping. Existing affordance-based methods primarily predict coarse interaction regions and cannot
directly constrain the grasping posture, leading to a disconnection between visual perception and
manipulation. To address this issue, we propose a multi-keypoint affordance representation for
functional dexterous grasping, which directly encodes task-driven grasp configurations by localizing
functional contact points. Our method introduces Contact-guided Multi-Keypoint Affordance (CMKA),
leveraging human grasping experience images for weak supervision combined with Large Vision Models
for fine affordance feature extraction, achieving generalization while avoiding manual keypoint
annotations. Additionally, we present a Keypoint-based Grasp matrix Transformation (KGT) method,
ensuring spatial consistency between hand keypoints and object contact points, thus providing a
direct link between visual perception and dexterous grasping actions. Experiments on public
real-world FAH datasets, IsaacGym simulation, and challenging robotic tasks demonstrate that our
method significantly improves affordance localization accuracy, grasp consistency, and
generalization to unseen tools and tasks, bridging the gap between visual affordance learning and
dexterous robotic manipulation. The source code and demo videos are publicly available at
https://github.com/PopeyePxx/MKA.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/dexterous-grasping|Dexterous Grasping]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/1041 - Multi-Keypoint Affordance Representation for Functional Dexterous Grasping]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Fan Yang, Dongsheng Luo, Wenrui Chen, Jiacheng Lin, Junjie Cai, Kailun Yang, Zhiyong Li, Yaonan Wang

