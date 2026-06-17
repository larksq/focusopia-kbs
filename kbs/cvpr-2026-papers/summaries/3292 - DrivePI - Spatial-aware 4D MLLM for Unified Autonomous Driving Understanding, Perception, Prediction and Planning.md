---
doc_type: short
full_text: sources/3292 - DrivePI - Spatial-aware 4D MLLM for Unified Autonomous Driving Understanding, Perception, Prediction and Planning.md
---

# 3292. DrivePI: Spatial-aware 4D MLLM for Unified Autonomous Driving Understanding, Perception, Prediction and Planning

**Source type:** CVPR 2026 accepted paper
**Paper title:** DrivePI: Spatial-aware 4D MLLM for Unified Autonomous Driving Understanding, Perception, Prediction and Planning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_DrivePI_Spatial-aware_4D_MLLM_for_Unified_Autonomous_Driving_Understanding_Perception_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_DrivePI_Spatial-aware_4D_MLLM_for_Unified_Autonomous_Driving_Understanding_Perception_CVPR_2026_paper.pdf

## Abstract-backed summary

Although multi-modal large language models (MLLMs) have shown strong capabilities across diverse
domains, their application in generating fine-grained 3D perception and prediction outputs in
autonomous driving remains underexplored. In this paper, we propose DrivePI, a novel spatial-aware
4D MLLM that serves as a unified Vision-Language-Action (VLA) framework that is also compatible with
vision-action (VA) models. Our method jointly performs spatial understanding, 3D perception (i.e.,
3D occupancy), prediction (i.e., occupancy flow), and planning (i.e., action outputs) in parallel
through end-to-end optimization. To obtain both precise geometric information and rich visual
appearance, our approach integrates point clouds, multi-view images, and language instructions
within a unified MLLM architecture. We further develop a data engine to generate text-occupancy and
text-flow QA pairs for 4D spatial understanding. Remarkably, with only a 0.5B Qwen2.5 model as MLLM
backbone, DrivePI as a single unified model matches or exceeds both existing VLA models and
specialized VA models. Specifically, compared to VLA models, DrivePI outperforms OpenDriveVLA-7B by
2.5% mean accuracy on nuScenes-QA and reduces collision rate by 70% over ORION (from 0.37% to 0.11%)
on nuScenes. Against specialized VA models, DrivePI surpasses FB-OCC by 10.3 RayIoU for 3D occupancy
on OpenOcc, reduces the mAVE from 0.591 to 0.509 for occupancy flow on OpenOcc, and achieves 32%
lower L2 error than VAD (from 0.72m to 0.49m) for planning on nuScenes. Code will be available at
https://github.com/happinesslz/DrivePI.

## Key concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]

## Source note

- [[sources/3292 - DrivePI - Spatial-aware 4D MLLM for Unified Autonomous Driving Understanding, Perception, Prediction and Planning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Zhe, Huang, Runhui, Yang, Rui, Yan, Siming, Wang, Zining, Hou, Lu, Lin, Di, Bai, Xiang, Zhao, Hengshuang

