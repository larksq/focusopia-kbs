---
doc_type: short
full_text: sources/3337 - Rounded or Streamlined Head? Bridging Concept Bottleneck Models and Attribute-Described Object Parts.md
---

# 3337. Rounded or Streamlined Head? Bridging Concept Bottleneck Models and Attribute-Described Object Parts

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rounded or Streamlined Head? Bridging Concept Bottleneck Models and Attribute-Described Object Parts
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Rounded_or_Streamlined_Head_Bridging_Concept_Bottleneck_Models_and_Attribute-Described_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Rounded_or_Streamlined_Head_Bridging_Concept_Bottleneck_Models_and_Attribute-Described_CVPR_2026_paper.pdf

## Abstract-backed summary

A faithful decision-making process requires models to ground human-understandable concepts both
spatially (where they appear in the image) and causally (how they influence the prediction). Recent
advances in Vision-Language Models (VLMs) enable concept-level alignment and have inspired Concept
Bottleneck Models (CBMs), which explain predictions by mapping image representations to
human-understandable concepts, allowing users to trace decisions through explicit semantic
reasoning. However, existing CBMs suffer from two key inconsistencies. First, semantic
inconsistency: VLMs often fail to localize fine-grained part-attribute concepts, producing noisy or
incomplete masks. Second, object inconsistency: object-agnostic concepts such as "head: streamlined
front profile" may describe multiple categories (e.g., fish or human); without enforcing object
identity, non-targeted regions can introduce spurious evidence that corrupts the bottleneck
representation. To address these challenges, we propose a new Object-Aware Concept Bottleneck Model
(OA-CBM) that jointly enforces semantic- and object-level consistency. Specifically, (1) we redefine
concepts as part-attribute pairs to enhance VLM robustness at the semantic level, and (2) introduce
class-agnostic object clustering to suppress irrelevant visual evidence. We further annotate two
grounding datasets with part-attribute descriptions and conduct extensive experiments. Results
demonstrate that OA-CBM produces more faithful and robust explanations while maintaining competitive
predictive performance.

## Key concepts

- [[concepts/concept-bottleneck-models|Concept Bottleneck Models]]
- [[concepts/concept-based-interpretability|Concept-Based Interpretability]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3337 - Rounded or Streamlined Head? Bridging Concept Bottleneck Models and Attribute-Described Object Parts]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yang, Zhang, Jiajin, Hu, Yaojun, Hao, Bingguang, Cao, Xin, Xia, Yingda, Tu, Danyang, Gu, Shi, Zhang, Ling

