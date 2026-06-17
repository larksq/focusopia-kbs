---
doc_type: source
venue: CVPR 2026
paper_index: 3061
---

# 3061. Contact-Aware Neural Dynamics

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jing_Contact-Aware_Neural_Dynamics_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jing_Contact-Aware_Neural_Dynamics_CVPR_2026_paper.pdf
- Authors: Jing, Changwei, Bandi, Jai Krishna, Ye, Jianglong, Duan, Yan, Abbeel, Pieter, Wang, Xiaolong, Yi, Sha
- Local PDF: not downloaded

## Linked summary

- [[summaries/3061 - Contact-Aware Neural Dynamics]]

## Concepts

- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Abstract

High-fidelity physics simulation is essential for scalable robotic learning, but the sim-to-real gap
persists, especially for tasks involving complex, dynamic, and discontinuous interactions like
physical contacts. Explicit system identification, which tunes explicit simulator parameters, is
often insufficient to align the intricate, high-dimensional, and state-dependent dynamics of the
real world. To overcome this, we propose an implicit sim-to-real alignment framework that learns to
directly align the simulator's dynamics with contact information. Our method treats the
off-the-shelf simulator as a base prior and learns a contact-aware neural dynamics model to refine
simulated states using real-world observations. We show that using tactile contact information from
robotic hands can effectively model the non-smooth discontinuities inherent in contact-rich tasks,
resulting in a neural dynamics model grounded by real-world data. We demonstrate that this learned
forward dynamics model improves state prediction accuracy and can be effectively used to predict
policy performance and refine policies trained purely in standard simulators, offering a scalable,
data-driven approach to sim-to-real alignment.

