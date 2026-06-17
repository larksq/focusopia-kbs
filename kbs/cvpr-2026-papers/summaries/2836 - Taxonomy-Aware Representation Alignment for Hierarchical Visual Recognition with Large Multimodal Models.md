---
doc_type: short
full_text: sources/2836 - Taxonomy-Aware Representation Alignment for Hierarchical Visual Recognition with Large Multimodal Models.md
---

# 2836. Taxonomy-Aware Representation Alignment for Hierarchical Visual Recognition with Large Multimodal Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Taxonomy-Aware Representation Alignment for Hierarchical Visual Recognition with Large Multimodal Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_Taxonomy-Aware_Representation_Alignment_for_Hierarchical_Visual_Recognition_with_Large_Multimodal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_Taxonomy-Aware_Representation_Alignment_for_Hierarchical_Visual_Recognition_with_Large_Multimodal_CVPR_2026_paper.pdf

## Abstract-backed summary

A high-performing, general-purpose visual understanding model should map visual inputs to a
taxonomic tree of labels, identify novel categories beyond the training set for which few or no
publicly available images exist. Large Multimodal Models (LMMs) have achieved remarkable progress in
fine-grained visual recognition (FGVR) for known categories. However, they remain limited in
hierarchical visual recognition (HVR) that aims at predicting consistent label paths from coarse to
fine categories, especially for novel categories. To tackle these challenges, we propose
Taxonomy-Aware Representation Alignment (TARA), a simple yet effective strategy to inject taxonomic
knowledge into LMMs. TARA leverages representations from biology foundation models (BFMs) that
encode rich biological relationships through hierarchical contrastive learning. By aligning the
intermediate representations of visual features with those of BFMs, LMMs are encouraged to extract
discriminative visual cues well structured in the taxonomy tree. Additionally, we align the
representations of the first answer token with the ground-truth label, flexibly bridging the gap
between contextualized visual features and categories of varying granularity according to user
intent. Experiments demonstrate that TARA consistently enhances LMMs' hierarchical consistency and
leaf node accuracy, enabling reliable recognition of both known and novel categories within complex
biological taxonomies. Code is available at https://github.com/PKU-ICST-MIPL/TARA_CVPR2026.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2836 - Taxonomy-Aware Representation Alignment for Hierarchical Visual Recognition with Large Multimodal Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Hulingxiao, Tan, Zhi, Peng, Yuxin

