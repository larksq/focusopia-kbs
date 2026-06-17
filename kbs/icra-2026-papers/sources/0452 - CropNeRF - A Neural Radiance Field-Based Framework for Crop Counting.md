---
doc_type: source
venue: ICRA 2026
paper_index: 452
---

# 0452. CropNeRF: A Neural Radiance Field-Based Framework for Crop Counting

## Provenance

- arXiv: http://arxiv.org/abs/2601.00207v1
- PDF: https://arxiv.org/pdf/2601.00207v1
- Authors: Md Ahmed Al Muzaddid, William J. Beksi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0452 - CropNeRF - A Neural Radiance Field-Based Framework for Crop Counting]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/neural-network|Neural Network]]

## Abstract

Rigorous crop counting is crucial for effective agricultural management and informed intervention
strategies. However, in outdoor field environments, partial occlusions combined with inherent
ambiguity in distinguishing clustered crops from individual viewpoints poses an immense challenge
for image-based segmentation methods. To address these problems, we introduce a novel crop counting
framework designed for exact enumeration via 3D instance segmentation. Our approach utilizes 2D
images captured from multiple viewpoints and associates independent instance masks for neural
radiance field (NeRF) view synthesis. We introduce crop visibility and mask consistency scores,
which are incorporated alongside 3D information from a NeRF model. This results in an effective
segmentation of crop instances in 3D and highly-accurate crop counts. Furthermore, our method
eliminates the dependence on crop-specific parameter tuning. We validate our framework on three
agricultural datasets consisting of cotton bolls, apples, and pears, and demonstrate consistent
counting performance despite major variations in crop color, shape, and size. A comparative analysis
against the state of the art highlights superior performance on crop counting tasks. Lastly, we
contribute a cotton plant dataset to advance further research on this topic.

