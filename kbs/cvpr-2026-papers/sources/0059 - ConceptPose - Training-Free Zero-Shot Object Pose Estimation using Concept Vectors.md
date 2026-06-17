---
doc_type: source
venue: CVPR 2026
paper_index: 59
---

# 0059. ConceptPose: Training-Free Zero-Shot Object Pose Estimation using Concept Vectors

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kuang_ConceptPose_Training-Free_Zero-Shot_Object_Pose_Estimation_using_Concept_Vectors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kuang_ConceptPose_Training-Free_Zero-Shot_Object_Pose_Estimation_using_Concept_Vectors_CVPR_2026_paper.pdf
- Authors: Kuang, Liming, Velikova, Yordanka, Saleh, Mahdi, Zaech, Jan-Nico, Paudel, Danda Pani, Busam, Benjamin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0059 - ConceptPose - Training-Free Zero-Shot Object Pose Estimation using Concept Vectors]]

## Concepts

- [[concepts/6d-pose-estimation|6D Pose Estimation]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Object pose estimation is a fundamental task in computer vision and robotics, yet most methods
require extensive, dataset-specific training. Concurrently, large-scale vision language models show
remarkable zero-shot capabilities. In this work, we bridge these two worlds by introducing
ConceptPose, a framework for object pose estimation that is both training-free and model-free.
ConceptPose leverages a vision-language-model (VLM) to create open-vocabulary 3D concept maps, where
each point is tagged with a concept vector derived from saliency maps. By establishing robust 3D-3D
correspondences across concept maps, our approach allows precise estimation of 6DoF relative pose.
Without any object or dataset-specific training, our approach achieves state-of-the-art results on
common zero shot relative pose estimation benchmarks, outperforming the strongest baseline by a
relative 62% in average ADD(-S) score, including methods that utilize extensive dataset-specific
training.

