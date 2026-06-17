---
doc_type: source
venue: CVPR 2026
paper_index: 3324
---

# 3324. DGGT: Feedforward 4D Reconstruction of Dynamic Driving Scenes using Unposed Images

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_DGGT_Feedforward_4D_Reconstruction_of_Dynamic_Driving_Scenes_using_Unposed_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_DGGT_Feedforward_4D_Reconstruction_of_Dynamic_Driving_Scenes_using_Unposed_CVPR_2026_paper.pdf
- Authors: Chen, Xiaoxue, Xiong, Ziyi, Chen, Yuantao, Li, Gen, Wang, Nan, Luo, Hongcheng, Chen, Long, Sun, Haiyang, Wang, Bing, Chen, Guang, Li, Hongyang, Zhang, Ya-Qin, Ye, Hangjun, Zhao, Hao
- Local PDF: not downloaded

## Linked summary

- [[summaries/3324 - DGGT - Feedforward 4D Reconstruction of Dynamic Driving Scenes using Unposed Images]]

## Concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Abstract

Autonomous driving needs fast, scalable 4D reconstruction and re-simulation for training and
evaluation, yet most methods for dynamic driving scenes still rely on per-scene optimization, known
camera calibration, or short frame windows, making them slow and impractical. We revisit this
problem from a feedforward perspective and introduce Driving Gaussian Grounded Transformer (DGGT), a
unified framework for pose-free dynamic scene reconstruction. We note that the existing
formulations, treating camera pose as a required input, limit flexibility and scalability. Instead,
we reformulate pose as an output of the model, enabling reconstruction directly from sparse, unposed
images and supporting an arbitrary number of views for long sequences. Our approach jointly predicts
per-frame 3D Gaussian maps and camera parameters, disentangles dynamics with a lightweight dynamic
head, and preserves temporal consistency with a lifespan head that modulates visibility over time. A
diffusion-based rendering refinement further reduces motion/interpolation artifacts and improves
novel-view quality under sparse inputs. The result is a single-pass, pose-free algorithm that
achieves state-of-the-art performance and speed. Trained and evaluated on large-scale driving
benchmarks (Waymo, nuScenes, Argoverse2), our method outperforms prior work both when trained on
each dataset and in zero-shot transfer across datasets, and it scales well as the number of input
frames increases.

