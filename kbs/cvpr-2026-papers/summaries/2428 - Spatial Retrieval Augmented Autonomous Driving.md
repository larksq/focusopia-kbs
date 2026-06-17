---
doc_type: short
full_text: sources/2428 - Spatial Retrieval Augmented Autonomous Driving.md
---

# 2428. Spatial Retrieval Augmented Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** Spatial Retrieval Augmented Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jia_Spatial_Retrieval_Augmented_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jia_Spatial_Retrieval_Augmented_Autonomous_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing autonomous driving systems rely on onboard sensors (cameras, LiDAR, IMU, etc) for
environmental perception. However, this paradigm is limited by the drive-time perception horizon and
often fails under limited view scope, occlusion or extreme conditions such as darkness and rain. In
contrast, human drivers are able to recall road structure even under poor visibility. To endow
models with this recall ability, we propose the spatial retrieval paradigm, introducing offline
retrieved geographic images as an additional input. These images are easy to obtain from offline
caches (e.g., Google Maps or stored autonomous driving datasets) without requiring additional
sensors, making it a plug-and-play extension for existing AD tasks. For experiments, we first extend
the nuScenes dataset with geographic images retrieved via Google Maps APIs and align the new data
with ego-vehicle trajectories. We establish baselines across five core autonomous driving tasks:
object detection, online mapping, occupancy prediction, end-to-end planning, and generative world
modeling. Extensive experiments show that the extended modality could enhance the performance of
certain tasks. We will open-source dataset curation code, data, and benchmarks for further study of
this new autonomous driving paradigm.

## Key concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/2428 - Spatial Retrieval Augmented Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jia, Xiaosong, Zhang, Chenhe, Jiang, Yule, Wong, Songbur, Zhang, Zhiyuan, Chen, Chen, Zhang, Shaofeng, Zhou, Xuanhe, Yang, Xue, Yan, Junchi, Jiang, Yu-Gang

