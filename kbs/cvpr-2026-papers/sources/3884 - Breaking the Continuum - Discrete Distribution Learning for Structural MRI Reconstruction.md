---
doc_type: source
venue: CVPR 2026
paper_index: 3884
---

# 3884. Breaking the Continuum: Discrete Distribution Learning for Structural MRI Reconstruction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lyu_Breaking_the_Continuum_Discrete_Distribution_Learning_for_Structural_MRI_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lyu_Breaking_the_Continuum_Discrete_Distribution_Learning_for_Structural_MRI_Reconstruction_CVPR_2026_paper.pdf
- Authors: Lyu, Tianle, Mo, Mengjingcheng, Wen, Ting, Song, Zhen, Xiong, Zinan, Zhu, Yanjie
- Local PDF: not downloaded

## Linked summary

- [[summaries/3884 - Breaking the Continuum - Discrete Distribution Learning for Structural MRI Reconstruction]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Abstract

Anatomical structures in MRI exhibit strong spatial priors, including well-defined boundaries, low
inter-subject variability, and consistent topology. These properties naturally induce clustered
patterns in the latent space, which are difficult to capture using conventional continuous
generative priors that assume smooth manifold distributions. To address this limitation, we propose
DiCoS (Discrete-Continuous Synthesis), a generative reconstruction framework that integrates
discrete structural reasoning with continuous refinement. DiCoS models an anatomy-aware discrete
distribution and generates diverse reconstructions in one coarse-to-fine pass through a Discrete
Prior Network (DPN). A Dual-domain Balanced Scoring (DBS) mechanism adaptively evaluates candidates
using both image-domain fidelity and k-space consistency. To further enhance realism, Micro
Diffusion Cycles (MDC) perform efficient score-guided refinement to enhance texture realism without
disturbing global topology. Experiments on the fastMRI knee and brain datasets demonstrate that
DiCoS achieves state-of-the-art reconstruction quality with sharper boundaries and improved
anatomical consistency. Beyond pixel metrics, segmentation-based evaluations further confirm
superior structural overlap and semantic alignment, highlighting DiCoS's advantages in anatomy-aware
reconstruction. The project page is available at https://kincin.github.io/DiCoS/.

