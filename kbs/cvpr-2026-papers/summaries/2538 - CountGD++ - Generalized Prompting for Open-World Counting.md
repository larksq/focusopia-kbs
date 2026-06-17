---
doc_type: short
full_text: sources/2538 - CountGD++ - Generalized Prompting for Open-World Counting.md
---

# 2538. CountGD++: Generalized Prompting for Open-World Counting

**Source type:** CVPR 2026 accepted paper
**Paper title:** CountGD++: Generalized Prompting for Open-World Counting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Amini-Naieni_CountGD_Generalized_Prompting_for_Open-World_Counting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Amini-Naieni_CountGD_Generalized_Prompting_for_Open-World_Counting_CVPR_2026_paper.pdf

## Abstract-backed summary

The flexibility and accuracy of methods for automatically counting objects in images and videos are
limited by the way the object can be specified. While existing methods allow users to describe the
target object with text and visual examples, the visual examples must be manually annotated inside
the image, and there is no way to specify what not to count. To address these gaps, we introduce
novel capabilities that expand how the target object can be specified. Specifically, we extend the
prompt to enable what not to count to be described with text and/or visual examples, introduce the
concept of `pseudo-exemplars' that automate the annotation of visual examples at inference, and
extend counting models to accept visual examples from both natural and synthetic external images. We
also use our new counting model, CountGD++, as a vision expert agent for an LLM. Together, these
contributions expand the prompt flexibility of multi-modal open-world counting and lead to
significant improvements in accuracy, efficiency, and generalization across multiple datasets. Code
is available at https://www.robots.ox.ac.uk/ vgg/research/countgd/.

## Key concepts

- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]

## Source note

- [[sources/2538 - CountGD++ - Generalized Prompting for Open-World Counting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Amini-Naieni, Niki, Zisserman, Andrew

