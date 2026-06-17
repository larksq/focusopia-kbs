---
doc_type: short
full_text: sources/2127 - Personalized Image Descriptions from Attention Sequences.md
---

# 2127. Personalized Image Descriptions from Attention Sequences

**Source type:** CVPR 2026 accepted paper
**Paper title:** Personalized Image Descriptions from Attention Sequences
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Personalized_Image_Descriptions_from_Attention_Sequences_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_Personalized_Image_Descriptions_from_Attention_Sequences_CVPR_2026_paper.pdf

## Abstract-backed summary

People can view the same image differently: they focus on different regions, objects, and details in
varying orders and describe them in distinct linguistic styles. This leads to substantial
variability in image descriptions. However, existing models for personalized image description focus
on linguistic style alone, with no prior work leveraging individual viewing patterns. We address
this gap by explicitly modeling personalized viewing behavior as a core factor in description
generation. Our method, DEPER (DEscription-PERception persona encoder), learns a subject embedding
that captures both linguistic style and viewing behavior, guided by an auxiliary
attention-prediction task. A lightweight adapter aligns these embeddings with a frozen
vision-language model, enabling few-shot personalization without retraining. Across four datasets
spanning diverse viewing tasks and both short and detailed descriptions, DEPER achieves a 24%
average improvement, showing that modeling personalized attention produces more human-aligned and
high-quality descriptions. We posit that understanding how people see helps predict what they say;
modeling human diversity in perception can improve both performance and human alignment in
multi-modal systems. Code is available at:
https://github.com/cvlab-stonybrook/Personalized-Image-Description

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/subject-driven-image-generation|Subject-Driven Image Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2127 - Personalized Image Descriptions from Attention Sequences]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xue, Ruoyu, Le, Hieu, Xu, Jingyi, Mondal, Sounak, Leite, Abe, Zelinsky, Gregory, Hoai, Minh, Samaras, Dimitris

