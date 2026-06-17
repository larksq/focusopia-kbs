---
doc_type: short
full_text: sources/3453 - Easy2Hard - From Partially to Fully Unmatched Modalities as Negative Samples in Contrastive Learning.md
---

# 3453. Easy2Hard: From Partially to Fully Unmatched Modalities as Negative Samples in Contrastive Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Easy2Hard: From Partially to Fully Unmatched Modalities as Negative Samples in Contrastive Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Easy2Hard_From_Partially_to_Fully_Unmatched_Modalities_as_Negative_Samples_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Easy2Hard_From_Partially_to_Fully_Unmatched_Modalities_as_Negative_Samples_CVPR_2026_paper.pdf

## Abstract-backed summary

Contrastive learning is widely used for generating multimodal data representations by aligning
embeddings of different modalities of the same data samples. This alignment is achieved through a
loss function that treats matched and unmatched modality pairs as positive and negative samples
within a data batch. However, when extending contrastive learning to scenarios involving more than
two modalities, existing approaches either rely solely on fully unmatched modalities as negative
samples, or fail to distinguish between partially and fully unmatched modalities, thereby
overlooking the fine-grained contrasting relationships. To address this limitation, we propose
Easy2Hard, a novel framework that explicitly separates partially and fully unmatched modalities. To
learn from negative samples at improved granularity, Easy2Hard further introduces a sigmoid
weighting curriculum that smoothly transitions the learning process from easy (partially unmatched)
to hard (fully unmatched) contrasts. Comprehensive evaluations on five multimodal datasets across
diverse domains demonstrate the superiority of our approach.

## Key concepts

- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]

## Source note

- [[sources/3453 - Easy2Hard - From Partially to Fully Unmatched Modalities as Negative Samples in Contrastive Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Zhicheng, Liu, Yichen, Ge, Chang, Jiang, Xiaopeng

