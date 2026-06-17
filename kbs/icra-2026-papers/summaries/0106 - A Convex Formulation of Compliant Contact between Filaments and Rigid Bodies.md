---
doc_type: short
full_text: sources/0106 - A Convex Formulation of Compliant Contact between Filaments and Rigid Bodies.md
---

# 0106. A Convex Formulation of Compliant Contact between Filaments and Rigid Bodies

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** A Convex Formulation of Compliant Contact between Filaments and Rigid Bodies
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.13434v1
- PDF: https://arxiv.org/pdf/2509.13434v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/methods-often|Methods Often]]

## Source note

- [[sources/0106 - A Convex Formulation of Compliant Contact between Filaments and Rigid Bodies]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Wei-Chen Li, Glen Chou

