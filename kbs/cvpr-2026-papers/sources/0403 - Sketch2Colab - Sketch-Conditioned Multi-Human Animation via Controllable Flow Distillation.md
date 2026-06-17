---
doc_type: source
venue: CVPR 2026
paper_index: 403
---

# 0403. Sketch2Colab: Sketch-Conditioned Multi-Human Animation via Controllable Flow Distillation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Daiya_Sketch2Colab_Sketch-Conditioned_Multi-Human_Animation_via_Controllable_Flow_Distillation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Daiya_Sketch2Colab_Sketch-Conditioned_Multi-Human_Animation_via_Controllable_Flow_Distillation_CVPR_2026_paper.pdf
- Authors: Daiya, Divyanshu, Bera, Aniket
- Local PDF: not downloaded

## Linked summary

- [[summaries/0403 - Sketch2Colab - Sketch-Conditioned Multi-Human Animation via Controllable Flow Distillation]]

## Concepts

- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/human-object-interaction|Human-Object Interaction]]

## Abstract

We present Sketch2Colab, which turns storyboard-style 2D sketches into coherent, object-aware 3D
multi-human motion with fine-grained control over agents, joints, timing, and contacts.
Diffusion-based motion generators offer strong realism but often rely on costly guidance for
multi-entity control and degrade under strong conditioning. Sketch2Colab instead learns a
sketch-conditioned diffusion prior and distills it into a rectified-flow student in latent space for
fast, stable sampling. To make motion follow storyboards closely, we guide the student with
differentiable objectives that enforce keyframes, paths, contacts, and physical consistency.
Collaborative motion naturally involves discrete changes in interaction, such as converging, forming
contact, cooperative transport, or disengaging, and a continuous flow alone struggles to sequence
these shifts cleanly. We address this with a lightweight continuous-time Markov chain (CTMC) planner
that tracks the active interaction regime and modulates the flow to produce clearer, synchronized
coordination in human-object-human motion. Experiments on CORE4D and InterHuman show that
Sketch2Colab outperforms baselines in constraint adherence and perceptual quality while sampling
substantially faster than diffusion-only alternatives.

