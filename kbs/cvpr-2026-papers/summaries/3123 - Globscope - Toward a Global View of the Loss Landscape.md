---
doc_type: short
full_text: sources/3123 - Globscope - Toward a Global View of the Loss Landscape.md
---

# 3123. Globscope: Toward a Global View of the Loss Landscape

**Source type:** CVPR 2026 accepted paper
**Paper title:** Globscope: Toward a Global View of the Loss Landscape
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mustaq_Globscope_Toward_a_Global_View_of_the_Loss_Landscape_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mustaq_Globscope_Toward_a_Global_View_of_the_Loss_Landscape_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding the global structure of neural network loss landscapes is important for gaining
insight into model merging, hyperparameter selection, generalization, and the relationships between
distinct solutions. Visualizing the global structure of loss landscapes is very challenging because
of the high dimensionality of the parameter space of neural networks. Prior work has primarily
focused on visualizing the loss landscape around one single basin, missing how different minima or
solutions relate to each other. We introduce Globscope, a framework that provides a global view of
the loss landscape across multiple solutions or basins. Globscope learns a low-dimensional
non-linear manifold of model parameters using an autoencoder, enabling both latent-space
visualization and reconstruction of full model weights. Then it summarizes the relations and
connections among minima on this manifold through topological data analysis. Our framework produces
continuous, interpretable visualizations that reveal global connectivity patterns in the landscape.
We compare Globscope with kernel-based methods and demonstrate its superior performance in
preserving the global structure across diverse solutions. We further show how Globscope can be used
to analyze two applications: revealing global low-loss solution pathways between distinct solutions
using mode connectivity algorithms, and visualizing permutation symmetries of different solutions
using re-basin approaches.

## Key concepts

- [[concepts/chart-understanding|Chart Understanding]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/3123 - Globscope - Toward a Global View of the Loss Landscape]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mustaq, Mashiat, Tricoche, Xavier M.

