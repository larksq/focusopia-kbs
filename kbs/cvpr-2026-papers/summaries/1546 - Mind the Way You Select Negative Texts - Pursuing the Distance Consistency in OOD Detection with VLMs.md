---
doc_type: short
full_text: sources/1546 - Mind the Way You Select Negative Texts - Pursuing the Distance Consistency in OOD Detection with VLMs.md
---

# 1546. Mind the Way You Select Negative Texts: Pursuing the Distance Consistency in OOD Detection with VLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mind the Way You Select Negative Texts: Pursuing the Distance Consistency in OOD Detection with VLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Mind_the_Way_You_Select_Negative_Texts_Pursuing_the_Distance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Mind_the_Way_You_Select_Negative_Texts_Pursuing_the_Distance_CVPR_2026_paper.pdf

## Abstract-backed summary

Out-of-distribution (OOD) detection seeks to identify samples from unknown classes, a critical
capability for deploying machine learning models in open-world scenarios. Recent research has
demonstrated that Vision-Language Models (VLMs) can effectively leverage their multi-modal
representations for OOD detection. However, current methods often incorporate intra-modal distance
during OOD detection, such as comparing negative texts with ID labels or comparing test images with
image proxies. This design paradigm creates an inherent inconsistency against the inter-modal
distance that CLIP-like VLMs are optimized for, potentially leading to suboptimal performance. To
address this limitation, we propose InterNeg, a simple yet effective framework that systematically
utilizes consistent inter-modal distance enhancement from textual and visual perspectives. From the
textual perspective, we devise an inter-modal criterion for selecting negative texts. From the
visual perspective, we dynamically identify high-confidence OOD images and invert them into the
textual space, generating extra negative text embeddings guided by inter-modal distance. Extensive
experiments across multiple benchmarks demonstrate the superiority of our approach. Notably, our
InterNeg achieves state-of-the-art performance compared to existing works, with a 3.47% reduction in
FPR95 on the large-scale ImageNet benchmark and a 5.50% improvement in AUROC on the challenging
Near-OOD benchmark.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/open-world-recognition|Open-World Recognition]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1546 - Mind the Way You Select Negative Texts - Pursuing the Distance Consistency in OOD Detection with VLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Zhikang, Xu, Qianqian, Wang, Zitai, Hua, Cong, Li, Sicong, Yang, Zhiyong, Huang, Qingming

