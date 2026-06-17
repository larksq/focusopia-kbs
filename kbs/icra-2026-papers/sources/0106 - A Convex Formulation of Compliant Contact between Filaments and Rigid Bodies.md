---
doc_type: source
venue: ICRA 2026
paper_index: 106
---

# 0106. A Convex Formulation of Compliant Contact between Filaments and Rigid Bodies

## Provenance

- arXiv: http://arxiv.org/abs/2509.13434v1
- PDF: https://arxiv.org/pdf/2509.13434v1
- Authors: Wei-Chen Li, Glen Chou
- Local PDF: not downloaded

## Linked summary

- [[summaries/0106 - A Convex Formulation of Compliant Contact between Filaments and Rigid Bodies]]

## Concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/methods-often|Methods Often]]

## Abstract

We present a computational framework for simulating filaments interacting with rigid bodies through
contact. Filaments are challenging to simulate due to their codimensionality, i.e., they are
one-dimensional structures embedded in three-dimensional space. Existing methods often assume that
filaments remain permanently attached to rigid bodies. Our framework unifies discrete elastic rod
(DER) modeling, a pressure field patch contact model, and a convex contact formulation to accurately
simulate frictional interactions between slender filaments and rigid bodies - capabilities not
previously achievable. Owing to the convex formulation of contact, each time step can be solved to
global optimality, guaranteeing complementarity between contact velocity and impulse. We validate
the framework by assessing the accuracy of frictional forces and comparing its physical fidelity
against baseline methods. Finally, we demonstrate its applicability in both soft robotics, such as a
stochastic filament-based gripper, and deformable object manipulation, such as shoelace tying,
providing a versatile simulator for systems involving complex filament-filament and filament-rigid
body interactions.

