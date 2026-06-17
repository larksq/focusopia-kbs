---
doc_type: short
full_text: sources/2202 - Cross-modal Identity Mapping - Minimizing Information Loss in Modality Conversion via Reinforcement Learning.md
---

# 2202. Cross-modal Identity Mapping: Minimizing Information Loss in Modality Conversion via Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cross-modal Identity Mapping: Minimizing Information Loss in Modality Conversion via Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jia_Cross-modal_Identity_Mapping_Minimizing_Information_Loss_in_Modality_Conversion_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jia_Cross-modal_Identity_Mapping_Minimizing_Information_Loss_in_Modality_Conversion_via_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Vision-Language Models (LVLMs) often omit or misrepresent critical visual content in generated
image captions. Minimizing such information loss will force LVLMs to focus on image details to
generate precise descriptions. However, measuring information loss during modality conversion is
inherently challenging due to the modal gap between visual content and text output. In this paper,
we argue that the quality of an image caption is positively correlated with the similarity between
images retrieved via text search using that caption. Based on this insight, we further propose
Cross-modal Identity Mapping (CIM), a reinforcement learning framework that enhances image
captioning without requiring additional annotations. Specifically, the method quantitatively
evaluates the information loss from two perspectives: Gallery Representation Consistency and
Query-gallery Image Relevance. Supervised under these metrics, LVLM minimizes information loss and
aims to achieve identity mapping from images to captions. The experimental results demonstrate the
superior performance of our method in image captioning, even when compared with Supervised
Fine-Tuning. Particularly, on the COCO-LN500 benchmark, CIM achieves a 20% improvement in relation
reasoning on Qwen2.5-VL-7B. The codes are released on GitHub.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2202 - Cross-modal Identity Mapping - Minimizing Information Loss in Modality Conversion via Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jia, Haonan, Dong, Shichao, Dong, Xin, Sun, Zenghui, Wang, Jin, Lan, Jinsong, Zhu, Xiaoyong, Zheng, Bo, Zhang, Kaifu

