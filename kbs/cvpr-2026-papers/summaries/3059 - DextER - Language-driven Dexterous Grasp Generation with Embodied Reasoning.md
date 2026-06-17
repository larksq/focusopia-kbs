---
doc_type: short
full_text: sources/3059 - DextER - Language-driven Dexterous Grasp Generation with Embodied Reasoning.md
---

# 3059. DextER: Language-driven Dexterous Grasp Generation with Embodied Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** DextER: Language-driven Dexterous Grasp Generation with Embodied Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_DextER_Language-driven_Dexterous_Grasp_Generation_with_Embodied_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_DextER_Language-driven_Dexterous_Grasp_Generation_with_Embodied_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Language-driven dexterous grasp generation requires the models to understand task semantics, 3D
geometry, and complex hand-object interactions. While vision-language models have been applied to
this problem, existing approaches directly map observations to grasp parameters without intermediate
reasoning about physical interactions. We present DextER, Dexterous Grasp Generation with Embodied
Reasoning, which introduces contact-based embodied reasoning for multi-finger manipulation. Our key
insight is that predicting which hand links contact where on the object surface provides an
embodiment-aware intermediate representation, bridging task semantics with physical constraints.
DextER autoregressively generates embodied contact tokens specifying which finger links contact
where on the object surface, followed by grasp tokens encoding the hand configuration. On DexGYS,
DextER achieves 67.14% success rate, outperforming state-of-the-art by 3.83 p.p. with 96.4%
improvement in intention alignment. We also demonstrate steerable generation through partial contact
specification, providing fine-grained control over grasp synthesis.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3059 - DextER - Language-driven Dexterous Grasp Generation with Embodied Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Junha, Park, Eunha, Cho, Minsu

