---
doc_type: short
full_text: sources/0642 - NeuROK - Generative 4D Neural Object Kinematics.md
---

# 0642. NeuROK: Generative 4D Neural Object Kinematics

**Source type:** CVPR 2026 accepted paper
**Paper title:** NeuROK: Generative 4D Neural Object Kinematics
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Geng_NeuROK_Generative_4D_Neural_Object_Kinematics_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Geng_NeuROK_Generative_4D_Neural_Object_Kinematics_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/world-models|World Models]]

## Source note

- [[sources/0642 - NeuROK - Generative 4D Neural Object Kinematics]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Geng, Chen, He, Guangzhao, Gao, Yue, Zhang, Yunzhi, Wu, Shangzhe, Wu, Jiajun

