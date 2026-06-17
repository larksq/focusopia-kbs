---
doc_type: short
full_text: sources/0404 - Efficient Equivariant Transformer for Self-Driving Agent Modeling.md
---

# 0404. Efficient Equivariant Transformer for Self-Driving Agent Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Efficient Equivariant Transformer for Self-Driving Agent Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Efficient_Equivariant_Transformer_for_Self-Driving_Agent_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Efficient_Equivariant_Transformer_for_Self-Driving_Agent_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurately modeling agent behaviors is an important task in self-driving. It is also a task with
many symmetries, such as equivariance to the order of agents and objects in the scene or
equivariance to arbitrary roto-translations of the entire scene as a whole; i.e.,
SE(2)-equivariance. The transformer architecture is a ubiquitous tool for modeling these symmetries.
While standard self-attention is inherently permutation equivariant, explicit pairwise relative
positional encodings have been the standard for introducing SE(2)-equivariance. However, this
approach introduces an additional cost that is quadratic in the number of agents, limiting its
scalability to larger scenes and batch sizes. In this work, we propose DriveGATr, a novel
transformer-based architecture for agent modeling that achieves SE(2)-equivariance without the
computational cost of existing methods. Inspired by recent advances in geometric deep learning,
DriveGATr encodes scene elements as multivectors in the 2D projective geometric algebra \mathbb R
^*_ 2,0,1 and processes them with a stack of equivariant transformer blocks. Crucially, DriveGATr
models geometric relationships using standard attention between multivectors, eliminating the need
for costly explicit pairwise relative positional encodings. Experiments on the Waymo Open Motion
Dataset demonstrate that DriveGATr is comparable to the state-of-the-art in traffic simulation and
establishes a superior Pareto front for performance vs computational cost.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/driving-world-models|Driving World Models]]
- [[concepts/embodied-navigation|Embodied Navigation]]

## Source note

- [[sources/0404 - Efficient Equivariant Transformer for Self-Driving Agent Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Scott, Chen, Dian, Wong, Kelvin, Zhang, Chris, Fallah, Kion, Urtasun, Raquel

