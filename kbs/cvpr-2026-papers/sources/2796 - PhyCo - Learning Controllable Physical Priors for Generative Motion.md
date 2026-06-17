---
doc_type: source
venue: CVPR 2026
paper_index: 2796
---

# 2796. PhyCo: Learning Controllable Physical Priors for Generative Motion

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Narayanan_PhyCo_Learning_Controllable_Physical_Priors_for_Generative_Motion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Narayanan_PhyCo_Learning_Controllable_Physical_Priors_for_Generative_Motion_CVPR_2026_paper.pdf
- Authors: Narayanan, Sriram, Jiang, Ziyu, Narasimhan, Srinivasa, Chandraker, Manmohan
- Local PDF: not downloaded

## Linked summary

- [[summaries/2796 - PhyCo - Learning Controllable Physical Priors for Generative Motion]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Modern video diffusion models excel at appearance synthesis but still struggle with physical
consistency: objects drift, collisions lack realistic rebound, and material responses seldom match
their underlying properties. We present PhyCo, a framework that introduces continuous,
interpretable, and physically grounded control into video generation. Our approach integrates three
key components: (i) a large-scale dataset of over 100K photorealistic simulation videos where
friction, restitution, deformation, and force are systematically varied across diverse scenarios;
(ii) physics-supervised fine-tuning of a pretrained diffusion model using a ControlNet conditioned
on pixel-aligned physical property maps; and (iii) VLM-guided reward optimization, where a
fine-tuned vision-language model evaluates generated videos with targeted physics queries and
provides differentiable feedback. This combination enables a generative model to produce physically
consistent and controllable outputs through variations in physical attributes--without any simulator
or geometry reconstruction at inference. On the Physics-IQ benchmark, PhyCo significantly improves
physical realism over strong baselines, and human studies confirm clearer and more faithful control
over physical attributes. Our results demonstrate a scalable path toward physically consistent,
controllable generative video models that generalize beyond synthetic training environments.

