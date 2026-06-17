---
doc_type: short
full_text: sources/2850 - LAM - Language Articulated Object Modelers.md
---

# 2850. LAM: Language Articulated Object Modelers

**Source type:** CVPR 2026 accepted paper
**Paper title:** LAM: Language Articulated Object Modelers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_LAM_Language_Articulated_Object_Modelers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_LAM_Language_Articulated_Object_Modelers_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce LAM, a system that explores collaboration between large language models and
vision-language models to generate articulated objects from text prompts without a visual prior or
prebuilt 3D assets. In contrast, we formulate articulated object generation as a unified
code-generation task, in which geometry and articulations can be co-designed from scratch. Given an
input text, LAM coordinates a team of specialized modules to generate code to represent the desired
articulated object procedurally. LAM first reasons about the hierarchical structure of parts (links)
with Link Designer, then writes code, compiles it, and debugs it with Geometry and Articulation
Coders and self-corrects with Geometry and Articulation Checkers. The code serves as a structured,
interpretable bridge between individual links, ensuring the correct relationships among them.
Experiments demonstrate the power of leveraging code as a generative medium within a collaboration
system, showcasing its effectiveness in automatically constructing complex articulated objects.

## Key concepts

- [[concepts/articulated-object-reconstruction|Articulated Object Reconstruction]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2850 - LAM - Language Articulated Object Modelers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Yipeng, Ge, Yunhao, Cai, Peilin, Seita, Daniel, Itti, Laurent

