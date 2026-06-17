---
doc_type: short
full_text: sources/1170 - GenMatter - Perceiving Physical Objects with Generative Matter Models.md
---

# 1170. GenMatter: Perceiving Physical Objects with Generative Matter Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** GenMatter: Perceiving Physical Objects with Generative Matter Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_GenMatter_Perceiving_Physical_Objects_with_Generative_Matter_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_GenMatter_Perceiving_Physical_Objects_with_Generative_Matter_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Human visual perception offers valuable insights for understanding computational principles of
motion-based scene interpretation. Humans robustly detect and segment moving entities that
constitute independently moveable chunks of matter, whether observing sparse moving dots, textured
surfaces, or naturalistic scenes. In contrast, existing computer vision systems lack a unified
approach that works across these diverse settings. Inspired by principles of human perception, we
propose a generative model that hierarchically groups low-level motion and appearance features into
particles (small Gaussians representing local matter), and groups particles into clusters capturing
coherently and independently moveable physical entities. We develop a hardware-accelerated inference
algorithm based on parallelized block Gibbs sampling to recover stable particle motion and
groupings. Our model operates on different kinds of inputs (random dots, stylized textures, or
naturalistic RGB video), enabling it to work across settings where biological vision succeeds but
existing computer vision approaches do not. We validate this unified framework across three domains:
on 2D random dot kinematograms, our approach captures human object perception including graded
uncertainty across ambiguous conditions; on a Gestalt-inspired dataset of camouflaged rotating
objects, our approach recovers correct 3D structure from motion and thereby accurate 2D object
segmentation; and on naturalistic RGB videos, our model tracks the moving 3D matter that makes up
deforming objects, enabling robust object-level scene understanding. This work thus establishes a
general framework for motion-based perception grounded in principles of human vision.

## Key concepts

- [[concepts/structure-from-motion|Structure from Motion]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1170 - GenMatter - Perceiving Physical Objects with Generative Matter Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Eric, Dasgupta, Arijit, Friedman, Yoni, Huot, Mathieu, Mansinghka, Vikash, O'Connell, Thomas, Freeman, William T., Tenenbaum, Joshua B.

