---
doc_type: source
venue: CVPR 2026
paper_index: 342
---

# 0342. ProM3E: Probabilistic Masked MultiModal Embedding Model for Ecology

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sastry_ProM3E_Probabilistic_Masked_MultiModal_Embedding_Model_for_Ecology_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sastry_ProM3E_Probabilistic_Masked_MultiModal_Embedding_Model_for_Ecology_CVPR_2026_paper.pdf
- Authors: Sastry, Srikumar, Khanal, Subash, Dhakal, Aayush, Lin, Jiayu, Cher, Dan, Jarosz, Phoenix, Jacobs, Nathan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0342 - ProM3E - Probabilistic Masked MultiModal Embedding Model for Ecology]]

## Concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Abstract

We introduce ProM3E, a probabilistic masked multimodal embedding model for any-to-any generation of
multimodal representations for ecology. ProM3E is based on masked modality reconstruction in the
embedding space, learning to infer missing modalities given a few context modalities. By design, our
model supports modality inversion in the embedding space. The probabilistic nature of our model
allows us to analyze the feasibility of fusing various modalities for given downstream tasks,
essentially learning what to fuse. Using these features of our model, we propose a novel cross-modal
retrieval approach that mixes inter-modal and intra-modal similarities to achieve superior
performance across all retrieval tasks. We further leverage the hidden representation from our model
to perform linear probing tasks and demonstrate the superior representation learning capability of
our model. All our code, datasets and model will be released at https://vishu26.github.io/prom3e.

