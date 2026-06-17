---
doc_type: source
venue: CVPR 2026
paper_index: 931
---

# 0931. BrickNet: Graph-Backed Generative Brick Assembly

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kulits_BrickNet_Graph-Backed_Generative_Brick_Assembly_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kulits_BrickNet_Graph-Backed_Generative_Brick_Assembly_CVPR_2026_paper.pdf
- Authors: Kulits, Peter, Schmid, Cordelia
- Local PDF: not downloaded

## Linked summary

- [[summaries/0931 - BrickNet - Graph-Backed Generative Brick Assembly]]

## Concepts

- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

We train a language model to generate LEGO(r)-brick build sequences. While prior work has been
restricted to discrete, voxel-like towers, we consider a much broader set of pieces, encompassing
thousands of part types with diverse connection semantics. To enable this, we first collect a
large-scale dataset of over 100,000 human-designed LDraw brick objects and scenes. The complexity of
our setting makes it challenging to autoregressively assemble structures that satisfy physical
constraints. When predicting block pose directly, build sequences quickly become invalid after a
small number of steps. Although pieces are placed in 3D space, it is the spatial relationships of
the parts which define the whole. With this in mind, we design a graph-based program representation
that parametrizes structure through connectivity, improving the physical grounding of generated
sequences. To enable future applications, we make our dataset and models available for research
purposes. https://kulits.github.io/BrickNet

