---
doc_type: short
full_text: sources/0403 - Sketch2Colab - Sketch-Conditioned Multi-Human Animation via Controllable Flow Distillation.md
---

# 0403. Sketch2Colab: Sketch-Conditioned Multi-Human Animation via Controllable Flow Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Sketch2Colab: Sketch-Conditioned Multi-Human Animation via Controllable Flow Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Daiya_Sketch2Colab_Sketch-Conditioned_Multi-Human_Animation_via_Controllable_Flow_Distillation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Daiya_Sketch2Colab_Sketch-Conditioned_Multi-Human_Animation_via_Controllable_Flow_Distillation_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/human-object-interaction|Human-Object Interaction]]

## Source note

- [[sources/0403 - Sketch2Colab - Sketch-Conditioned Multi-Human Animation via Controllable Flow Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Daiya, Divyanshu, Bera, Aniket

