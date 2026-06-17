---
doc_type: short
full_text: sources/3628 - ORD - Object-Relation Decoupling for Generalized 3D Visual Grounding.md
---

# 3628. ORD: Object-Relation Decoupling for Generalized 3D Visual Grounding

**Source type:** CVPR 2026 accepted paper
**Paper title:** ORD: Object-Relation Decoupling for Generalized 3D Visual Grounding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_ORD_Object-Relation_Decoupling_for_Generalized_3D_Visual_Grounding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_ORD_Object-Relation_Decoupling_for_Generalized_3D_Visual_Grounding_CVPR_2026_paper.pdf

## Abstract-backed summary

3D visual grounding task aims to accurately identify and grounding target objects in 3D space based
on natural language descriptions,where the effective exploitation of relative relations between the
target and anchor is crucial.However, in existing methods, relative relations are often tightly
entangled with entity semantics. This tight coupling encourages models to rely on semantic shortcuts
from entity names, making it difficult to maintain good generalization under multi-view and complex
multi-object scenarios.To address this, we propose an object-relation decoupling framework that
treats target-anchor relations as first-class geometric and semantic primitives and models them
explicitly.First, we construct a scene-level relative geometric representation that encodes the
direction and distance between the target and anchor, and introduce a scene-level hyper-object token
as a unified prior for scale and viewpoint.Second, we develop a predicate-decoupled cross-modal
alignment strategy that preserves only predicates carrying spatial relational semantics while
masking out all other tokens, thereby suppressing semantic leakage from entity names.Finally, we
design an anchor-guided regression module that predicts auxiliary anchors and samples their features
to guide the model in learning entity semantics from text, explicitly injecting target-anchor priors
and effectively resolving ambiguities in complex multi-object scenes.Extensive experiments on
multiple 3D visual grounding benchmarks demonstrate that our method consistently outperforms
state-of-the-art approaches and exhibits strong robustness and generalization under challenging
multi-view and relation-intensive settings.

## Key concepts

- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/3628 - ORD - Object-Relation Decoupling for Generalized 3D Visual Grounding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Ronggang, Meng, Fansen, Zhang, Huaidong, Xu, Xuemiao

