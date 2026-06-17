---
doc_type: short
full_text: sources/1475 - Multi-view Crowd Tracking Transformer with View-Ground Interactions Under Large Real-World Scenes.md
---

# 1475. Multi-view Crowd Tracking Transformer with View-Ground Interactions Under Large Real-World Scenes

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multi-view Crowd Tracking Transformer with View-Ground Interactions Under Large Real-World Scenes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Multi-view_Crowd_Tracking_Transformer_with_View-Ground_Interactions_Under_Large_Real-World_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Multi-view_Crowd_Tracking_Transformer_with_View-Ground_Interactions_Under_Large_Real-World_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-view crowd tracking estimates each person's tracking trajectories on the ground of the scene.
Recent research works mainly rely on CNNs-based multi-view crowd tracking architectures, and most of
them are evaluated and compared on relatively small datasets, such as Wildtrack and MultiviewX.
Since these two datasets are collected in small scenes and only contain tens of frames in the
evaluation stage, it is difficult for the current methods to be applied to real-world applications
where scene size and occlusion are more complicated. In this paper, we propose a Transformer-based
multi-view crowd tracking model, MVTrackTrans, which adopts interactions between camera views and
the ground plane for enhanced multi-view tracking performance. Besides, for better evaluation, we
collect and label two large real-world multi-view tracking datasets, MVCrowdTrack and CityTrack,
which contain a much larger scene size over a longer time period. Compared with existing methods on
the two large and new datasets, the proposed MVTrackTrans model achieves better performance,
demonstrating the advantages of the model design in dealing with large scenes. We believe the
proposed datasets and model will push the frontiers of the task to more practical scenarios, and the
datasets and code are available at: https://github.com/zqyq/MVTrackTrans.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/1475 - Multi-view Crowd Tracking Transformer with View-Ground Interactions Under Large Real-World Scenes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Qi, Chen, Jixuan, Zhang, Kaiyi, Yu, Xinquan, Chan, Antoni B., Huang, Hui

