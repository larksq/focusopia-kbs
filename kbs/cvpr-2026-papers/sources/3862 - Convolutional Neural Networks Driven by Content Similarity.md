---
doc_type: source
venue: CVPR 2026
paper_index: 3862
---

# 3862. Convolutional Neural Networks Driven by Content Similarity

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zou_Convolutional_Neural_Networks_Driven_by_Content_Similarity_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zou_Convolutional_Neural_Networks_Driven_by_Content_Similarity_CVPR_2026_paper.pdf
- Authors: Zou, Ligeng, Zhao, Guihu
- Local PDF: not downloaded

## Linked summary

- [[summaries/3862 - Convolutional Neural Networks Driven by Content Similarity]]

## Concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Abstract

Although convolutional neural networks (CNNs) have continued to evolve in recent years, Transformers
have become increasingly popular in the field of computer vision. In this work, we introduce a
mechanism for CNNs to aggregate information based on content similarity--an ability analogous to the
self-attention mechanism. We achieve this by proposing a sorting operation that transforms the
feature similarity between tokens into relative positional information: specifically, rearranging
tokens such that tokens with higher feature similarity are placed closer together. This approach
allows convolution operations to be indirectly transformed into an aggregation mode driven by
content similarity. Experiments show that our proposed model, named Ego, achieves promising results
across various tasks, underscoring the untapped potential of CNNs. Code and models are publicly
available at https://github.com/essenceoftheworld/ego.

