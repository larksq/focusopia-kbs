---
doc_type: short
full_text: sources/0950 - ReScene4D - Temporally Consistent Semantic Instance Segmentation of Evolving Indoor 3D Scenes.md
---

# 0950. ReScene4D: Temporally Consistent Semantic Instance Segmentation of Evolving Indoor 3D Scenes

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReScene4D: Temporally Consistent Semantic Instance Segmentation of Evolving Indoor 3D Scenes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Steiner_ReScene4D_Temporally_Consistent_Semantic_Instance_Segmentation_of_Evolving_Indoor_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Steiner_ReScene4D_Temporally_Consistent_Semantic_Instance_Segmentation_of_Evolving_Indoor_3D_CVPR_2026_paper.pdf

## Abstract-backed summary

Indoor environments evolve as objects move, appear, or leave the scene. Capturing these dynamics
requires maintaining temporally consistent instance identities across intermittently captured 3D
scans, even when changes are unobserved. We introduce and formalize the task of temporally sparse 4D
indoor semantic instance segmentation (SIS), which jointly segments, identifies, and temporally
associates object instances. This setting poses a challenge for existing 3DSIS methods, which
require a discrete matching step due to their lack of temporal reasoning, and for 4D LiDAR
approaches, which perform poorly due to their reliance on high-frequency temporal measurements that
are uncommon in the longer-horizon evolution of indoor environments. We propose ReScene4D, a novel
method that adapts 3DSIS architectures for 4DSIS without needing dense observations. Our method
enables temporal information sharing--using spatiotemporal contrastive loss, masking, and
serialization--to adaptively leverage geometric and semantic priors across observations. This shared
context enables consistent instance tracking and improves standard 3DSIS performance. To evaluate
this task, we define a new metric, t-mAP, that extends mAP to reward temporal identity consistency.
ReScene4D achieves state-of-the-art performance on the 3RScan dataset, establishing a new benchmark
for understanding evolving indoor scenes.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0950 - ReScene4D - Temporally Consistent Semantic Instance Segmentation of Evolving Indoor 3D Scenes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Steiner, Emily, Zheng, Jianhao, Howard-Jenkins, Henry, Xie, Chris, Armeni, Iro

