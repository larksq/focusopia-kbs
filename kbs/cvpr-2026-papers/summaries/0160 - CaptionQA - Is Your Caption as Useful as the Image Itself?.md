---
doc_type: short
full_text: sources/0160 - CaptionQA - Is Your Caption as Useful as the Image Itself?.md
---

# 0160. CaptionQA: Is Your Caption as Useful as the Image Itself?

**Source type:** CVPR 2026 accepted paper
**Paper title:** CaptionQA: Is Your Caption as Useful as the Image Itself?
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_CaptionQA_Is_Your_Caption_as_Useful_as_the_Image_Itself_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_CaptionQA_Is_Your_Caption_as_Useful_as_the_Image_Itself_CVPR_2026_paper.pdf

## Abstract-backed summary

Image captions serve as efficient surrogates for visual content in multimodal systems such as
retrieval, recommendation, multi-step agentic inference pipelines. Yet current evaluation practices
miss a fundamental question: Can captions stand-in for images in real downstream tasks? We propose a
utility-based benchmark, CaptionQA, to evaluate model-generated captions, where caption quality is
measured by how well it supports downstream tasks. CaptionQA is an extensible domain-dependent
benchmark covering 4 domains, Natural, Document, E-commerce, and Embodied AI, each with fine-grained
taxonomies (25 top-level and 69 subcategories) that identify useful information for domain-specific
tasks. CaptionQA builds 33,027 densely annotated multiple-choice questions (50.3 per image on
average) that explicitly require visual information to answer, providing a comprehensive probe of
caption utility. In our evaluation protocol, an LLM answers these questions using captions alone,
directly measuring whether captions preserve image-level utility and are utilizable by a downstream
LLM. Evaluating state-of-the-art MLLMs reveals substantial gaps between the image and its caption
utility. Notably, models nearly identical on traditional image-QA benchmarks lower by up to 32% in
caption utility. We release CaptionQA along with an open-source pipeline for extension to new
domains.

## Key concepts

- [[concepts/embodied-ai|Embodied AI]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/0160 - CaptionQA - Is Your Caption as Useful as the Image Itself?]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Shijia, Liu, Yunong, Zhai, Bohan, Sun, Ximeng, Liu, Zicheng, Barsoum, Emad, Li, Manling, Xu, Chenfeng

