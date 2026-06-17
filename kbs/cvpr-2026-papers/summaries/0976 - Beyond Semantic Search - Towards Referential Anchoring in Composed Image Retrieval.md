---
doc_type: short
full_text: sources/0976 - Beyond Semantic Search - Towards Referential Anchoring in Composed Image Retrieval.md
---

# 0976. Beyond Semantic Search: Towards Referential Anchoring in Composed Image Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Semantic Search: Towards Referential Anchoring in Composed Image Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Beyond_Semantic_Search_Towards_Referential_Anchoring_in_Composed_Image_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Beyond_Semantic_Search_Towards_Referential_Anchoring_in_Composed_Image_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

Composed Image Retrieval (CIR) has demonstrated significant potential by enabling flexible,
multimodal queries that combine a reference image and modification text. However, CIR inherently
prioritizes semantic matching, struggling to reliably retrieve a user-specified instance across
contexts. In practice, emphasizing concrete instance fidelity over broad semantics is often more
consequential. In this work, we propose Object-Anchored Composed Image Retrieval (OACIR), a novel
fine-grained retrieval task that mandates strict instance-level consistency. To advance research on
this task, we construct OACIRR (OACIR on Real-world images), the first large-scale, multi-domain
benchmark comprising over 160K quadruples and four challenging candidate galleries enriched with
hard-negative instance distractors. Each quadruple augments the compositional query with a bounding
box that visually anchors the object in the reference image, providing a precise and flexible way to
ensure instance preservation. To address the OACIR task, we propose AdaFocal, a framework featuring
a Context-Aware Attention Modulator that adaptively intensifies attention within the specified
instance region, dynamically balancing focus between the anchored instance and the broader
compositional context. Extensive experiments demonstrate that AdaFocal substantially outperforms
existing compositional retrieval models, particularly in maintaining instance-level fidelity,
thereby establishing a robust baseline for this challenging task while opening new directions for
more flexible, instance-aware retrieval systems.

## Key concepts

- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/0976 - Beyond Semantic Search - Towards Referential Anchoring in Composed Image Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yuxin, Zhou, Yinan, Chen, Yuxin, Zhang, Ziqi, Ma, Zongyang, Yuan, Chunfeng, Li, Bing, Gao, Jun, Hu, Weiming

