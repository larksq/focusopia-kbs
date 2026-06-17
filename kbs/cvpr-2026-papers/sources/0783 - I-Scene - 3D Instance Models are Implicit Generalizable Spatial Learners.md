---
doc_type: source
venue: CVPR 2026
paper_index: 783
---

# 0783. I-Scene: 3D Instance Models are Implicit Generalizable Spatial Learners

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ling_I-Scene_3D_Instance_Models_are_Implicit_Generalizable_Spatial_Learners_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ling_I-Scene_3D_Instance_Models_are_Implicit_Generalizable_Spatial_Learners_CVPR_2026_paper.pdf
- Authors: Ling, Lu, Ge, Yunhao, Sheng, Yichen, Bera, Aniket
- Local PDF: not downloaded

## Linked summary

- [[summaries/0783 - I-Scene - 3D Instance Models are Implicit Generalizable Spatial Learners]]

## Concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Abstract

Generalization remains the central challenge for interactive 3D scene generation. Existing
learning-based approaches ground spatial understanding in limited scene dataset, restricting
generalization to new layouts. We instead reprogram a pre-trained 3D instance generator to act as a
scene-level learner via, replacing dataset-bounded supervision with model-centric spatial
supervision. This reprogramming unlocks the generator's transferable spatial knowledge, enabling
generalization to unseen layouts and novel object compositions. Remarkably, spatial reasoning still
emerges even when the training scenes are randomly composed objects. This demonstrates that the
generator's transferable scene prior provides a rich learning signal for inferring proximity,
support, and symmetry from purely geometric cues. Replacing widely used canonical space, we
instantiate this insight with a view-centric formulation of the scene space, yielding a fully
feed-forward, generalizable scene generator that learns spatial relations directly from the instance
model. Quantitative and qualitative results show that a 3D instance generator is an implicit spatial
learner and reasoner, pointing toward foundation models for interactive 3D scene understanding and
generation. The code is accessible at \href https://luling06.github.io/I-Scene-project/ the project
page .

