---
doc_type: source
venue: CVPR 2026
paper_index: 642
---

# 0642. NeuROK: Generative 4D Neural Object Kinematics

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Geng_NeuROK_Generative_4D_Neural_Object_Kinematics_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Geng_NeuROK_Generative_4D_Neural_Object_Kinematics_CVPR_2026_paper.pdf
- Authors: Geng, Chen, He, Guangzhao, Gao, Yue, Zhang, Yunzhi, Wu, Shangzhe, Wu, Jiajun
- Local PDF: not downloaded

## Linked summary

- [[summaries/0642 - NeuROK - Generative 4D Neural Object Kinematics]]

## Concepts

- [[concepts/world-models|World Models]]

## Abstract

Data-driven approaches have revolutionized 3D vision, enabling transformers to effectively
reconstruct and generate static 3D objects. However, generating simulative 4D dynamics---realistic
temporal deformations of static objects under various physical conditions---remains challenging and
often ad hoc despite being critical for building comprehensive 3D world models. Most existing
methods assume a predefined physical model and use system identification to estimate parameters,
restricting these methods to specific categories and small-scale datasets. We propose that these
restrictions can be overcome by learning a data-driven kinematic state parameterization for
object-centric physical systems. Specifically, we learn both a latent space of all possible states
of the object and a decoder that maps any sampled latent to a plausibly deformed shape of the
object. We refer to this parameterization as Neural Object Kinematics (NeuROK), and learn a
transformer-based encoder-decoder model on a curated large-scale 4D dataset. This formulation and
the learned model significantly simplify the generation of simulative dynamics since we only need to
consider the dynamics within a low-dimensional latent space from the Lagrangian mechanics'
perspective in classical physics. We demonstrate the effectiveness and generality of this framework
across diverse dynamic object types, showing clear advantages over prior works.

