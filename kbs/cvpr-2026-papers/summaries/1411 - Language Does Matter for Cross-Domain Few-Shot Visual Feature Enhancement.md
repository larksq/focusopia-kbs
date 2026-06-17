---
doc_type: short
full_text: sources/1411 - Language Does Matter for Cross-Domain Few-Shot Visual Feature Enhancement.md
---

# 1411. Language Does Matter for Cross-Domain Few-Shot Visual Feature Enhancement

**Source type:** CVPR 2026 accepted paper
**Paper title:** Language Does Matter for Cross-Domain Few-Shot Visual Feature Enhancement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Language_Does_Matter_for_Cross-Domain_Few-Shot_Visual_Feature_Enhancement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Language_Does_Matter_for_Cross-Domain_Few-Shot_Visual_Feature_Enhancement_CVPR_2026_paper.pdf

## Abstract-backed summary

Cross-domain few-shot image interpretation (CD-FSII) has been significantly advanced by fine-tuning
pre-trained visual feature models using limited labeled samples in target domains. However, profound
cross-domain distribution discrepancies, along with inherent conflicts between extensive object
visual appearance variations and limited annotations, trap those existing pure visual feature
representations into some non-transferable short-cut patterns, thus degrading their cross-domain
generalization capacity. To mitigate this problem, we present a simple yet effective cross-modal
visual feature enhancement framework which primarily contributes in the following three aspects. 1)
We make the first attempt to introduce linguistic descriptions of image attributes to regulate the
pre-trained visual feature model for specific target image adaptation. Specifically, image-level
attributes (e.g., object appearance in individual images) and domain-level attributes (e.g., overall
style and background characteristics of the dataset) are extracted using a pre-trained image
captioning model and a large language model (LLM), respectively, to construct comprehensive
linguistic characterizations. 2) A lightweight residual cross-attention scheme is developed to
seamlessly embed linguistic descriptions of image attributes into visual feature representations,
thereby compensating for the limitations of purely visual cues in capturing cross-domain
transferable high-level semantic characteristics. 3) The proposed framework is task-agnostic and can
be seamlessly integrated with off-the-shelf pre-trained visual feature models. It demonstrates
superior generalization performance compared to several state-of-the-art methods across multiple
CD-FSII benchmarks, including image classification, semantic segmentation, and object detection. We
will release all code and data to facilitate further research.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/1411 - Language Does Matter for Cross-Domain Few-Shot Visual Feature Enhancement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Fei, Zhang, Xiwen, Qiu, Qingqing, Zhang, Lei, Wei, Wei, Ding, Chen, Zhang, Yi, Li, Liang, Yue, Xiangyu, Zhang, Yanning

