---
doc_type: short
full_text: sources/1218 - UnsOcc - 3D Semantic Occupancy Prediction in Unstructured Scene Via Rendering Fusion.md
---

# 1218. UnsOcc: 3D Semantic Occupancy Prediction in Unstructured Scene Via Rendering Fusion

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** UnsOcc: 3D Semantic Occupancy Prediction in Unstructured Scene Via Rendering Fusion
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2606.03581v1
- PDF: https://arxiv.org/pdf/2606.03581v1

## Abstract-backed summary

Unstructured scenes present unique challenges for autonomous driving, as irregular obstacles and
sparse scene layouts undermine the effectiveness of traditional perception methods such as 3D object
detection. 3D semantic occupancy prediction has emerged as a prominent focus due to its ability to
provide dense spatial representations by assigning semantic labels to individual voxels in 3D space.
However, directly applying 3D semantic occupancy prediction to unstructured scenes remains
challenging because scene sparsity hinders effective cross-modal fusion and the more severe
long-tail distribution in these scenarios further degrades prediction performance. To validate the
effectiveness of our approach, we construct a dedicated dataset of unstructured scenes collected
from open-pit mines. Based on this, we propose UnsOcc, a multi-modal 3D semantic occupancy
prediction framework that improves robustness in unstructured environments. At its core, we
introduce a rendering-based fusion module, RenderFusion, which enhances cross-modal feature
alignment through bidirectional rendering supervision. Furthermore, we propose GSRefinement, a
detail-aware auxiliary supervision method based on Gaussian Splatting that projects sparse 3D
occupancy predictions into dense 2D semantic segmentation maps, enabling effective supervision for
long-tail categories. Extensive experiments on both the open-pit mine dataset and the nuScenes
dataset demonstrate that our method significantly outperforms existing state-of-the-art approaches.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-modal|Multi Modal]]
- [[concepts/unstructured-environments|Unstructured Environments]]

## Source note

- [[sources/1218 - UnsOcc - 3D Semantic Occupancy Prediction in Unstructured Scene Via Rendering Fusion]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ye Wu, Ruiqi Song, Baiyong Ding, Nanxin Zeng, Junjie Cheng, Yunfeng Ai

