---
doc_type: short
full_text: sources/0846 - Learning to Identify Out-of-Distribution Objects for 3D LiDAR Anomaly Segmentation.md
---

# 0846. Learning to Identify Out-of-Distribution Objects for 3D LiDAR Anomaly Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning to Identify Out-of-Distribution Objects for 3D LiDAR Anomaly Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mosco_Learning_to_Identify_Out-of-Distribution_Objects_for_3D_LiDAR_Anomaly_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mosco_Learning_to_Identify_Out-of-Distribution_Objects_for_3D_LiDAR_Anomaly_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding the surrounding environment is fundamental in autonomous driving and robotic
perception. Distinguishing between known classes and previously unseen objects is crucial in
real-world environments, as done in Anomaly Segmentation. However, research in the 3D field remains
limited, with most existing approaches applying post-processing techniques from 2D vision. To cover
this lack, we propose a new efficient approach that directly operates in the feature space, modeling
the feature distribution of inlier classes to constrain anomalous samples. Moreover, the only
publicly available 3D LiDAR anomaly segmentation dataset contains simple scenarios, with few anomaly
instances, and exhibits a severe domain gap due to its sensor resolution. To bridge this gap, we
introduce a set of mixed real-synthetic datasets for 3D LiDAR anomaly segmentation, built upon
established semantic segmentation benchmarks, with multiple out-of-distribution objects and diverse,
complex environments. Extensive experiments demonstrate that our approach achieves state-of-the-art
and competitive results on the existing real-world dataset and the newly introduced mixed datasets,
respectively, validating the effectiveness of our method and the utility of the proposed datasets.
Code and datasets are available at https://simom0.github.io/lido-page/.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/0846 - Learning to Identify Out-of-Distribution Objects for 3D LiDAR Anomaly Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mosco, Simone, Fusaro, Daniel, Pretto, Alberto

