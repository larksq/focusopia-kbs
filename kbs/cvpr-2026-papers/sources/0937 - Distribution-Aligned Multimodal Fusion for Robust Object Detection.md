---
doc_type: source
venue: CVPR 2026
paper_index: 937
---

# 0937. Distribution-Aligned Multimodal Fusion for Robust Object Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hao_Distribution-Aligned_Multimodal_Fusion_for_Robust_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hao_Distribution-Aligned_Multimodal_Fusion_for_Robust_Object_Detection_CVPR_2026_paper.pdf
- Authors: Hao, Xiaohui, Pu, Yanglin, Wang, Yongjun, She, Rui
- Local PDF: not downloaded

## Linked summary

- [[summaries/0937 - Distribution-Aligned Multimodal Fusion for Robust Object Detection]]

## Concepts

- [[concepts/image-fusion|Image Fusion]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Cross-degradation generalization remains a critical challenge for RGB-infrared multimodal object
detection, especially when training data covers limited degradation types. This paper presents a
distribution alignment framework with a key insight: aligning fused features to the pretrained
distribution where the frozen detector performs optimally, rather than adapting to training-specific
degradations. By freezing the pretrained detector and training only a lightweight fusion module, our
approach leverages complementary infrared information to reduce distribution shift while maintaining
computational efficiency. The method achieves state-of-the-art results on three benchmarks with 4x
faster training. Critically, we demonstrate that aligning to the pretrained distribution
substantially outperforms aligning to training degradations when generalizing to unseen scenarios.

