---
doc_type: short
full_text: sources/2026 - R4-CGQA - Retrieval-based Vision Language Models for Computer Graphics Image Quality Assessment.md
---

# 2026. R4-CGQA: Retrieval-based Vision Language Models for Computer Graphics Image Quality Assessment

**Source type:** CVPR 2026 accepted paper
**Paper title:** R4-CGQA: Retrieval-based Vision Language Models for Computer Graphics Image Quality Assessment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_R4-CGQA_Retrieval-based_Vision_Language_Models_for_Computer_Graphics_Image_Quality_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_R4-CGQA_Retrieval-based_Vision_Language_Models_for_Computer_Graphics_Image_Quality_CVPR_2026_paper.pdf

## Abstract-backed summary

Immersive Computer Graphics (CGs) rendering has become ubiquitous in modern daily life. However,
comprehensively evaluating CG quality remains challenging for two reasons: (1) existing CG datasets
lack systematic descriptions of rendering quality; and (2) existing CG quality assessment methods
cannot provide reasonable text-based explanations. To address these issues, we first identify six
key perceptual dimensions of CG quality from the user perspective and construct a dataset of
3.5\mathrm K CG images with corresponding quality descriptions. Each description covers CG style,
content, and perceived quality along the selected dimensions. Furthermore, we use a subset of the
dataset to build several question-answer benchmarks based on the descriptions in order to evaluate
the responses of existing Vision Language Models (VLMs). We find that current VLMs are not
sufficiently accurate in judging fine-grained CG quality, but that descriptions of visually similar
images can significantly improve a VLM's understanding of a given CG image. Motivated by this
observation, we adopt retrieval-augmented generation and propose a two-stream retrieval framework
that effectively enhances the CG quality assessment capabilities of VLMs. Experiments on several
representative VLMs demonstrate that our method substantially improves their performance on CG
quality assessment. The public dataset and code are at: https://github.com/lizhuangzi/R4-CGQA

## Key concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2026 - R4-CGQA - Retrieval-based Vision Language Models for Computer Graphics Image Quality Assessment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Zhuangzi, Jin, Jian, Cai, Shilv, Lin, Weisi

