---
doc_type: short
full_text: sources/0861 - Semantic Derivative Flow - Graph-Guided Diffusion for Controllable Instance Interactions.md
---

# 0861. Semantic Derivative Flow: Graph-Guided Diffusion for Controllable Instance Interactions

**Source type:** CVPR 2026 accepted paper
**Paper title:** Semantic Derivative Flow: Graph-Guided Diffusion for Controllable Instance Interactions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mei_Semantic_Derivative_Flow_Graph-Guided_Diffusion_for_Controllable_Instance_Interactions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mei_Semantic_Derivative_Flow_Graph-Guided_Diffusion_for_Controllable_Instance_Interactions_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite remarkable progress in text-to-image diffusion models, controlling the semantic and spatial
relationships between interacting instances remains a fundamental challenge. Current methods that
inject spatial constraints often fail to model the intrinsic functional dependencies between
entities, leading to implausible interactions. In this paper, we introduce Semantic Derivative Flow
(SDF), a novel graph-guided framework that structures the diffusion process within a directed
acyclic interaction graph. Our core innovation is a theoretically-motivated derivative attention
mechanism, which explicitly enforces the semantic representation of a predicate to be derived from
its subject, and the object from the predicate, formalizing a differentiable semantic graph. This
principled approach compels the generative process to adhere to the logical chain of interaction. We
further integrate a global context node and a real-time regional refinement module to ground the
graph in the visual domain holistically. Extensive experiments demonstrate that our model, an
instantiation of SDF, establishes a new state-of-the-art in fidelity and controllability on the
HICODet benchmark. We complement our empirical results with a theoretical analysis, framing our
method as structured message passing on interaction graphs, which provides a rigorous justification
for its efficacy and generalization benefits.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0861 - Semantic Derivative Flow - Graph-Guided Diffusion for Controllable Instance Interactions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mei, Shibin, Wang, Hang, Ni, Bingbing

