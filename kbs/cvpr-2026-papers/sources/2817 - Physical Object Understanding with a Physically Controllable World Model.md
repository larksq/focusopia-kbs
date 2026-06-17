---
doc_type: source
venue: CVPR 2026
paper_index: 2817
---

# 2817. Physical Object Understanding with a Physically Controllable World Model

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Venkatesh_Physical_Object_Understanding_with_a_Physically_Controllable_World_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Venkatesh_Physical_Object_Understanding_with_a_Physically_Controllable_World_Model_CVPR_2026_paper.pdf
- Authors: Venkatesh, Rahul, Kotar, Klemen, Chen, Lilian Naing, Lee, Wanhee, Ancone, Gia, Kim, Seungwoo, Wheeler, Luca Thomas, Watrous, Jared, Chen, Honglin, Bear, Daniel, Stojanov, Stefan, Yamins, Daniel LK
- Local PDF: not downloaded

## Linked summary

- [[summaries/2817 - Physical Object Understanding with a Physically Controllable World Model]]

## Concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Abstract

A central challenge in visual intelligence is learning the physical structure of scenes from raw
videos: how regions form objects and the laws that govern their interactions. Solving these tasks
requires world models capable of inferring distributional states of the world from partial
observations -- capabilities that current architectures do not provide. We introduce a new class of
probabilistic world models that support estimation of the probability of any visual variable, such
as appearance and dynamics, conditioned on any other variables. Here, we identify that these models
can be trained efficiently with autoregressive sequence modeling, yielding world models from which
rich object understanding emerges. First, we demonstrate that our model captures the physical laws
governing how objects move by generating multiple plausible future states of the world through
sequential inference. Then, by analyzing motion correlations across these futures, we extract
objects and articulated object subparts. Having discovered these objects, we show that our world
model can manipulate them in 3D. Finally, we demonstrate how physical relationships between objects
can be computed from the world model, enabling applications such as Visual Jenga.

