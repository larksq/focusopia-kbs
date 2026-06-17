---
doc_type: source
venue: CVPR 2026
paper_index: 3113
---

# 3113. PhysX-Anything: Simulation-Ready Physical 3D Assets from Single Image

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cao_PhysX-Anything_Simulation-Ready_Physical_3D_Assets_from_Single_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cao_PhysX-Anything_Simulation-Ready_Physical_3D_Assets_from_Single_Image_CVPR_2026_paper.pdf
- Authors: Cao, Ziang, Hong, Fangzhou, Chen, Zhaoxi, Pan, Liang, Liu, Ziwei
- Local PDF: not downloaded

## Linked summary

- [[summaries/3113 - PhysX-Anything - Simulation-Ready Physical 3D Assets from Single Image]]

## Concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/embodied-ai|Embodied AI]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Abstract

3D modeling is shifting from static visual representations toward physical, articulated assets that
can be directly used in simulation and interaction. However, most existing 3D generation methods
overlook key physical and articulation properties, thereby limiting their utility in embodied AI. To
bridge this gap, we introduce PhysX-Anything, the first simulation-ready physical 3D generative
framework that, given a single in-the-wild image, produces high-quality sim-ready 3D assets with
explicit geometry, articulation, and physical attributes. Specifically, we propose the first
VLM-based physical 3D generative model, along with a new 3D representation that efficiently
tokenizes geometry. It reduces the number of tokens by 193x, enabling explicit geometry learning
within standard VLM token budgets without introducing any special tokens during fine-tuning and
significantly improving generative quality. In addition, to overcome the limited diversity of
existing physical 3D datasets, we construct a new dataset, PhysX-Mobility, which expands the object
categories in prior physical 3D datasets by over 2xand includes more than 2K common real-world
objects with rich physical annotations. Extensive experiments on PhysX-Mobility and in-the-wild
images demonstrate that PhysX-Anything delivers strong generative performance and robust
generalization. Furthermore, simulation-based experiments in a MuJoCo-style environment validate
that our sim-ready assets can be directly used for contact-rich robotic policy learning. We believe
PhysX-Anything can substantially empower a broad range of downstream applications, especially in
embodied AI and physics-based simulation.

