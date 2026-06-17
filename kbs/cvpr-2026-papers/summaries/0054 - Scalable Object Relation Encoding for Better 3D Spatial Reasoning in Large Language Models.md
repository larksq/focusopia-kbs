---
doc_type: short
full_text: sources/0054 - Scalable Object Relation Encoding for Better 3D Spatial Reasoning in Large Language Models.md
---

# 0054. Scalable Object Relation Encoding for Better 3D Spatial Reasoning in Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scalable Object Relation Encoding for Better 3D Spatial Reasoning in Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Scalable_Object_Relation_Encoding_for_Better_3D_Spatial_Reasoning_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Scalable_Object_Relation_Encoding_for_Better_3D_Spatial_Reasoning_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Spatial reasoning focuses on locating target objects based on spatial relations in 3D scenes, which
plays a crucial role in developing intelligent embodied agents. Due to the limited availability of
3D scene-language paired data, it is challenging to train models with strong reasoning ability from
scratch. Previous approaches have attempted to inject 3D scene representations into the input space
of Large Language Models (LLMs) and leverage the pretrained comprehension and reasoning abilities
for spatial reasoning. However, models encoding absolute positions struggle to extract spatial
relations from prematurely fused features, while methods explicitly encoding all spatial relations
(which is quadratic in the number of objects) as input tokens suffer from poor scalability. To
address these limitations, we propose QuatRoPE, a novel positional embedding method with an input
length that is linear to the number of objects, and explicitly calculates pairwise spatial relations
through the dot product in attention layers. QuatRoPE's holistic vector encoding of 3D coordinates
guarantees a high degree of spatial consistency, maintaining fidelity to the scene's geometric
integrity. Additionally, we introduce the Isolated Gated RoPE Extension (IGRE), which effectively
limits QuatRoPE's influence to object-related tokens, thereby minimizing interference with the LLM's
existing positional embeddings and maintaining the LLM's original capabilities. Extensive
experiments demonstrate the effectiveness of our approaches. The code and data are available at
https://github.com/oceanflowlab/QuatRoPE.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0054 - Scalable Object Relation Encoding for Better 3D Spatial Reasoning in Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Shengli, Zheng, Minghang, Zheng, Feng, Liu, Yang

