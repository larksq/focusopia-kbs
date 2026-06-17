---
doc_type: short
full_text: sources/1339 - Franca - Nested Matryoshka Clustering for Scalable Visual Representation Learning.md
---

# 1339. Franca: Nested Matryoshka Clustering for Scalable Visual Representation Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Franca: Nested Matryoshka Clustering for Scalable Visual Representation Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Venkataramanan_Franca_Nested_Matryoshka_Clustering_for_Scalable_Visual_Representation_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Venkataramanan_Franca_Nested_Matryoshka_Clustering_for_Scalable_Visual_Representation_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Franca (pronounced Fran-ka): free one; the first fully open-source (data, code, weights)
vision foundation model that matches and in many cases surpasses the performance of state-of-the-art
proprietary models, e.g., DINOv2, CLIP, SigLIPv2, etc. Our approach is grounded in a transparent
training pipeline inspired by Web-SSL and uses publicly available data: ImageNet-21K and a subset of
ReLAION-2B. Beyond model release, we tackle critical limitations in self-supervised learning
clustering methods. Existing approaches assign image features to large codebooks via clustering
algorithms such as Sinkhorn-Knopp, but they often overlook the inherent ambiguity in cluster
semantics. To address this, we introduce a multi-head clustering projector based on nested
Matryoshka representations. This design progressively refines features into increasingly
fine-grained clusters without increasing the model size, producing higher-quality dense
representations. Additionally, we propose a novel positional disentanglement strategy that
explicitly removes positional biases from dense representations.This leads to consistent gains on
several downstream benchmarks, demonstrating the utility of cleaner feature spaces. Our
contributions establish a new standard for transparent, high-performance vision models and open a
path toward more reproducible and generalizable foundation models for the broader AI community.

## Key concepts

- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1339 - Franca - Nested Matryoshka Clustering for Scalable Visual Representation Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Venkataramanan, Shashanka, Pariza, Valentinos, Salehi, Mohammadreza, Knobel, Lukas, Ramzi, Elias, Gidaris, Spyros, Bursuc, Andrei, Asano, Yuki M

