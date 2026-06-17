---
doc_type: source
venue: CVPR 2026
paper_index: 3202
---

# 3202. InterPrior: Scaling Generative Control for Physics-Based Human-Object Interactions

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_InterPrior_Scaling_Generative_Control_for_Physics-Based_Human-Object_Interactions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_InterPrior_Scaling_Generative_Control_for_Physics-Based_Human-Object_Interactions_CVPR_2026_paper.pdf
- Authors: Xu, Sirui, Schulter, Samuel, Ziyadi, Morteza, He, Xialin, Fei, Xiaohan, Wang, Yu-Xiong, Gui, Liang-Yan
- Local PDF: not downloaded

## Linked summary

- [[summaries/3202 - InterPrior - Scaling Generative Control for Physics-Based Human-Object Interactions]]

## Concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-object-interaction|Human-Object Interaction]]

## Abstract

Humans rarely plan whole-body interactions with objects at the level of explicit whole-body
movements. High-level intentions, such as affordance, define the goal, while coordinated balance,
contact, and manipulation can emerge naturally from underlying physical and motor priors. Scaling
such priors is key to enabling humanoids to compose and generalize loco-manipulation skills across
diverse contexts while maintaining physically coherent whole-body coordination. To this end, we
introduce InterPrior, a scalable framework that learns a unified generative controller through
large-scale imitation pretraining and post-training by reinforcement learning. InterPrior first
distills a full-reference imitation expert into a versatile, goal-conditioned variational policy
that reconstructs motion from multimodal observations and high-level intent. While the distilled
policy reconstructs training behaviors, it does not generalize reliably due to the vast
configuration space of large-scale human-object interactions. To address this, we apply data
augmentation with physical perturbations, and then perform reinforcement learning finetuning to
improve competence on unseen goals and initializations. Together, these steps consolidate the
reconstructed latent skills into a valid manifold, yielding a motion prior that generalizes beyond
the training data, e.g., it can incorporate new behaviors such as interactions with unseen objects.
We further demonstrate its effectiveness for user-interactive control and its potential for real
robot deployment.

