---
doc_type: source
venue: CVPR 2026
paper_index: 350
---

# 0350. RetFormer: Multimodal Retrieval for Enhancing Image Recognition

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_RetFormer_Multimodal_Retrieval_for_Enhancing_Image_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_RetFormer_Multimodal_Retrieval_for_Enhancing_Image_Recognition_CVPR_2026_paper.pdf
- Authors: Yu, Tianrui, Liang, Xiubo, Wang, Hongzhi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0350 - RetFormer - Multimodal Retrieval for Enhancing Image Recognition]]

## Concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

The expansion of Transformers and the collection of high-quality multimodal datasets have propelled
deep neural networks to achieve unprecedented performance in vision and language tasks. However,
applying these advances is non-trivial in real-world applications. The extensive number of
parameters complicates model updates, and real-world data often features a long-tailed distribution
along with noisy labels. To address the above issues, we propose to explore the internal structure
of the neural network for learning with sample relationships, rather than just increasing the number
of model parameters. Specifically, we introduce RetFormer, a model enhanced with a multimodal
knowledge base for storing world knowledge, and a retrieval cross-fusion module designed to
establish robust multimodal sample relationships by leveraging content from the knowledge base.
RetFormer establishes a robust relationship between image and text modalities by integrating
information from external knowledge bases into the model's decision-making process, thus overcoming
the limitations of traditional approaches on model size and datasets. Our experiments demonstrate
the benefits of integrating large-scale image-text datasets into vision tasks and exemplify the
importance of modeling the relationship between image and text modalities. We have evaluated our
approach on the task of long-tailed recognition and learning with noisy labels and have shown that
it achieves state-of-the-art accuracies.

