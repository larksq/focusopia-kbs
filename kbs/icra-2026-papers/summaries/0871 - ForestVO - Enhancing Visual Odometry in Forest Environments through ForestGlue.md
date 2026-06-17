---
doc_type: short
full_text: sources/0871 - ForestVO - Enhancing Visual Odometry in Forest Environments through ForestGlue.md
---

# 0871. ForestVO: Enhancing Visual Odometry in Forest Environments through ForestGlue

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ForestVO: Enhancing Visual Odometry in Forest Environments through ForestGlue
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.01261v1
- PDF: https://arxiv.org/pdf/2504.01261v1

## Abstract-backed summary

Recent advancements in visual odometry systems have improved autonomous navigation; however,
challenges persist in complex environments like forests, where dense foliage, variable lighting, and
repetitive textures compromise feature correspondence accuracy. To address these challenges, we
introduce ForestGlue, enhancing the SuperPoint feature detector through four configurations -
grayscale, RGB, RGB-D, and stereo-vision - optimised for various sensing modalities. For feature
matching, we employ LightGlue or SuperGlue, retrained with synthetic forest data. ForestGlue
achieves comparable pose estimation accuracy to baseline models but requires only 512 keypoints -
just 25% of the baseline's 2048 - to reach an LO-RANSAC AUC score of 0.745 at a 10° threshold. With
only a quarter of keypoints needed, ForestGlue significantly reduces computational overhead,
demonstrating effectiveness in dynamic forest environments, and making it suitable for real-time
deployment on resource-constrained platforms. By combining ForestGlue with a transformer-based pose
estimation model, we propose ForestVO, which estimates relative camera poses using matched 2D pixel
coordinates between frames. On challenging TartanAir forest sequences, ForestVO achieves an average
relative pose error (RPE) of 1.09 m and a kitti_score of 2.33%, outperforming direct-based methods
like DSO by 40% in dynamic scenes. Despite using only 10% of the dataset for training, ForestVO
maintains competitive performance with TartanVO while being a significantly lighter model. This work
establishes an end-to-end deep learning pipeline specifically tailored for visual odometry in
forested environments, leveraging forest-specific training data to optimise feature correspondence
and pose estimation, thereby enhancing the accuracy and robustness of autonomous navigation systems.

## Key concepts

- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/complex-environments|Complex Environments]]
- [[concepts/constrained-environments|Constrained Environments]]
- [[concepts/dynamic-environments|Dynamic Environments]]

## Source note

- [[sources/0871 - ForestVO - Enhancing Visual Odometry in Forest Environments through ForestGlue]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Thomas Pritchard, Saifullah Ijaz, Ronald Clark, Basaran Bahadir Kocer

