---
doc_type: source
venue: CVPR 2026
paper_index: 1898
---

# 1898. SymphoMotion: Joint Control of Camera Motion and Object Dynamics for Coherent Video Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_SymphoMotion_Joint_Control_of_Camera_Motion_and_Object_Dynamics_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_SymphoMotion_Joint_Control_of_Camera_Motion_and_Object_Dynamics_for_CVPR_2026_paper.pdf
- Authors: Zhang, Guiyu, Chen, Yabo, Xiang, Xunzhi, Huang, Junchao, Wang, Zhongyu, Jiang, Li
- Local PDF: not downloaded

## Linked summary

- [[summaries/1898 - SymphoMotion - Joint Control of Camera Motion and Object Dynamics for Coherent Video Generation]]

## Concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Controlling both camera motion and object dynamics is essential for coherent and expressive video
generation, yet current methods typically handle only one motion type or rely on ambiguous 2D cues
that entangle camera-induced parallax with true object movement. We present SymphoMotion, a unified
motion-control framework that jointly governs camera trajectories and object dynamics within a
single model. SymphoMotion features a Camera Trajectory Control mechanism that integrates explicit
camera paths with geometry-aware cues to ensure stable, structurally consistent viewpoint
transitions, and an Object Dynamics Control mechanism that combines 2D visual guidance with 3D
trajectory embeddings to enable depth-aware, spatially coherent object manipulation. To support
large-scale training and evaluation, we further construct RealCOD-25K, a comprehensive real-world
dataset containing paired camera poses and object-level 3D trajectories across diverse indoor and
outdoor scenes, addressing a key data gap in unified motion control. Extensive experiments and user
studies show that SymphoMotion significantly outperforms existing methods in visual fidelity, camera
controllability, and object-motion accuracy, establishing a new benchmark for unified motion control
in video generation.

