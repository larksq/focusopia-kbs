---
doc_type: short
full_text: sources/3879 - GraspGen-X - Cross-Embodiment 6-DOF Diffusion-based Grasping.md
---

# 3879. GraspGen-X: Cross-Embodiment 6-DOF Diffusion-based Grasping

**Source type:** CVPR 2026 accepted paper
**Paper title:** GraspGen-X: Cross-Embodiment 6-DOF Diffusion-based Grasping
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_GraspGen-X_Cross-Embodiment_6-DOF_Diffusion-based_Grasping_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_GraspGen-X_Cross-Embodiment_6-DOF_Diffusion-based_Grasping_CVPR_2026_paper.pdf

## Abstract-backed summary

We study cross-embodiment 6-DOF robot grasping. Unlike prior works, we require the model not only to
generalize to novel objects / scenes but also to novel gripper morphologies and physical grasping
processes. Our method extends diffusion model based generative 6-DOF grasping models to condition on
the additional gripper's representation. We propose a swept-volume heuristic for encoding the
gripper. We train our cross-embodiment model with procedural grippers and a large-scale dataset of
395 Million grasps. In simulation experiments, our model has the best zero-shot generalization to
novel real-world grippers and objects over baseline methods. Our model also serves as a good
initialization for fine-tuning to adapt to novel grippers. In ablations, we demonstrate the
efficiency of our sweep-volume gripper representation and our procedural gripper training dataset.
Last, we show zero-shot generalization to real-world novel grippers for 6-DOF grasping, surpassing
baselines in cross-embodiment generalization.

## Key concepts

- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3879 - GraspGen-X - Cross-Embodiment 6-DOF Diffusion-based Grasping]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Beining, Chao, Yu-Wei, Coumans, Erwin, Eppner, Clemens, Deng, Jia, Birchfield, Stan, Murali, Adithyavairavan

