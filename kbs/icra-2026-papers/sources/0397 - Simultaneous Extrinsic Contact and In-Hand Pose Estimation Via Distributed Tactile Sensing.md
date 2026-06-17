---
doc_type: source
venue: ICRA 2026
paper_index: 397
---

# 0397. Simultaneous Extrinsic Contact and In-Hand Pose Estimation Via Distributed Tactile Sensing

## Provenance

- arXiv: http://arxiv.org/abs/2512.23856v1
- PDF: https://arxiv.org/pdf/2512.23856v1
- Authors: Mark Van der Merwe, Kei Ota, Dmitry Berenson, Nima Fazeli, Devesh K. Jha
- Local PDF: not downloaded

## Linked summary

- [[summaries/0397 - Simultaneous Extrinsic Contact and In-Hand Pose Estimation Via Distributed Tactile Sensing]]

## Concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/pose-estimation|Pose Estimation]]

## Abstract

Prehensile autonomous manipulation, such as peg insertion, tool use, or assembly, require precise
in-hand understanding of the object pose and the extrinsic contacts made during interactions.
Providing accurate estimation of pose and contacts is challenging. Tactile sensors can provide local
geometry at the sensor and force information about the grasp, but the locality of sensing means
resolving poses and contacts from tactile alone is often an ill-posed problem, as multiple
configurations can be consistent with the observations. Adding visual feedback can help resolve
ambiguities, but can suffer from noise and occlusions. In this work, we propose a method that pairs
local observations from sensing with the physical constraints of contact. We propose a set of
factors that ensure local consistency with tactile observations as well as enforcing physical
plausibility, namely, that the estimated pose and contacts must respect the kinematic and force
constraints of quasi-static rigid body interactions. We formalize our problem as a factor graph,
allowing for efficient estimation. In our experiments, we demonstrate that our method outperforms
existing geometric and contact-informed estimation pipelines, especially when only tactile
information is available. Video results can be found at https://tacgraph.github.io/.

