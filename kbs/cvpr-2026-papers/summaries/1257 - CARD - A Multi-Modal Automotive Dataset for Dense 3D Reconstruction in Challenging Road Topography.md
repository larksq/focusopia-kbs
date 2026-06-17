---
doc_type: short
full_text: sources/1257 - CARD - A Multi-Modal Automotive Dataset for Dense 3D Reconstruction in Challenging Road Topography.md
---

# 1257. CARD: A Multi-Modal Automotive Dataset for Dense 3D Reconstruction in Challenging Road Topography

**Source type:** CVPR 2026 accepted paper
**Paper title:** CARD: A Multi-Modal Automotive Dataset for Dense 3D Reconstruction in Challenging Road Topography
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Elazab_CARD_A_Multi-Modal_Automotive_Dataset_for_Dense_3D_Reconstruction_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Elazab_CARD_A_Multi-Modal_Automotive_Dataset_for_Dense_3D_Reconstruction_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Autonomous driving must operate reliably across diverse surfaces to enable safe mobility. However,
most driving datasets are captured on well-paved flat roads. Moreover, recent driving datasets
primarily provide sparse LiDAR ground truth for images, which is insufficient for assessing
fine-grained geometry in depth estimation and completion. To address these gaps, we introduce CARD,
a multi-modal driving dataset that delivers quasi-dense 3D ground truth across continuous sequences
rich in speed bumps, potholes, irregular surfaces and off-road segments. Our sensor suite includes
synchronized global-shutter stereo cameras, front and rear LiDARs, 6-DoF poses from LiDAR-inertial
odometry, per-wheel motion traces, and full calibration. Notably, our multi-LiDAR fusion yields 500K
valid depth pixels per frame, about 6.5x more than KITTI Depth Completion and 10x more on average
than other public driving datasets. The dataset spans 110 km and 4.7 hours across Germany and Italy.
In addition, CARD provides 2D bounding boxes targeting road-topography irregularities, enabling
accurate benchmarking for both geometry and perception tasks. Furthermore, we introduce a
standardized evaluation protocol for road surface irregularities and a stereo-guided depth
completion variant that achieves leading performance on CARD. Moreover, we benchmark
state-of-the-art depth estimation models to establish strong baselines. We host CARD on Hugging Face
with an open source SDK and standardized splits to enable public leaderboards and reproducible
evaluation. The CARD dataset is hosted on (https://huggingface.co/CARD-Data).

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/1257 - CARD - A Multi-Modal Automotive Dataset for Dense 3D Reconstruction in Challenging Road Topography]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Elazab, Gasser, Neuhaus, Frank, Koß, Tilman, Splietker, Malte, Date, Aditya, Unterreiner, Michael, Jansen, Maximilian, Hellwich, Olaf

