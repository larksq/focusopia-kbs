---
doc_type: short
full_text: sources/2600 - Mixture-of-Experts based Feature Decoupling for Open Vocabulary Scene Graph Generation.md
---

# 2600. Mixture-of-Experts based Feature Decoupling for Open Vocabulary Scene Graph Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mixture-of-Experts based Feature Decoupling for Open Vocabulary Scene Graph Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Mixture-of-Experts_based_Feature_Decoupling_for_Open_Vocabulary_Scene_Graph_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Mixture-of-Experts_based_Feature_Decoupling_for_Open_Vocabulary_Scene_Graph_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

In recent years, while Scene Graph Generation has advanced significantly, mainstream methods remain
constrained by predefined object and relationship categories, limiting generalization to open
real-world scenarios. Inspired by open vocabulary object detection, recent efforts have expanded SGG
to the open vocabulary domain. However, these models often rely on off-the-shelf VLMs, lacking
discriminative attribute extraction and suffering from limited object-relationship semantic
interaction, which leads to misclassification of novel categories. To address these issues, we
propose the MoE Feature Decoupling (MoE-FD) framework for Open Vocabulary Scene Graph Generation.
MoE-FD adaptively learns feature decoupling for objects and relationships via multiple experts,
prioritizing critical features through gating network weights. Moreover, it models semantic
interactions between objects and relationships using iterative cross-attention, enhancing
relationship triple associations and visual-semantic alignment. The main contributions of MoE-FD are
threefold: (1) A MoE-based feature decoupling framework that adaptively enhances discriminative
feature representation for objects and relations. (2) Semantic interaction modeling between objects
and relations to strengthen relationship triple associations and image-text alignment accuracy. (3)
Extensive experiments demonstrate the effectiveness of MoE-FD on the Visual Genome dataset.

## Key concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2600 - Mixture-of-Experts based Feature Decoupling for Open Vocabulary Scene Graph Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yiming, You, Sisi, Bao, Bing-Kun

