---
doc_type: source
venue: CVPR 2026
paper_index: 1005
---

# 1005. Retrieve-to-Restore: Efficient All-in-One Image Restoration with a Retrieval-Based Degradation Bank

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Retrieve-to-Restore_Efficient_All-in-One_Image_Restoration_with_a_Retrieval-Based_Degradation_Bank_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Retrieve-to-Restore_Efficient_All-in-One_Image_Restoration_with_a_Retrieval-Based_Degradation_Bank_CVPR_2026_paper.pdf
- Authors: Wang, Chenxu, Zhang, Kai, Yang, Jian
- Local PDF: not downloaded

## Linked summary

- [[summaries/1005 - Retrieve-to-Restore - Efficient All-in-One Image Restoration with a Retrieval-Based Degradation Bank]]

## Concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Abstract

All-in-one image restoration aims to recover clean images from heterogeneous degradations with a
single model, but joint training on multiple degradations with a shared backbone often induces
cross-task interference and unstable optimization, making it hard to maintain strong performance
across all tasks. To address this, we propose Retrieve-to-Restore (R2R), a lightweight framework
that decouples degradation adaptation from backbone computation through a retrieval-based
degradation bank. Specifically, R2R externalizes degradation knowledge as unified,
degradation-specific priors stored in a compact degradation bank. A degradation amalgamator
aggregates intra-class features guided by ground truth into task-level clean priors during training,
while degradation matching retrieves the most relevant prior at inference to modulate backbone
features for restoration. This retrieval-guided design explicitly separates degradation cues from
shared reconstruction capacity, enabling stable multi-degradation training and straightforward
scaling to additional degradation types. Extensive comparisons on benchmarks with one, three, and
five degradations show that R2R achieves PSNR on par with state-of-the-art all-in-one methods while
using about 91% fewer MACs.

