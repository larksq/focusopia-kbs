---
doc_type: source
venue: CVPR 2026
paper_index: 3879
---

# 3879. GraspGen-X: Cross-Embodiment 6-DOF Diffusion-based Grasping

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_GraspGen-X_Cross-Embodiment_6-DOF_Diffusion-based_Grasping_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_GraspGen-X_Cross-Embodiment_6-DOF_Diffusion-based_Grasping_CVPR_2026_paper.pdf
- Authors: Han, Beining, Chao, Yu-Wei, Coumans, Erwin, Eppner, Clemens, Deng, Jia, Birchfield, Stan, Murali, Adithyavairavan
- Local PDF: not downloaded

## Linked summary

- [[summaries/3879 - GraspGen-X - Cross-Embodiment 6-DOF Diffusion-based Grasping]]

## Concepts

- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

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

