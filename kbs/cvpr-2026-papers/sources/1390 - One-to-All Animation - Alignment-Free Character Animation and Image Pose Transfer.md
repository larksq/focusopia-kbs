---
doc_type: source
venue: CVPR 2026
paper_index: 1390
---

# 1390. One-to-All Animation: Alignment-Free Character Animation and Image Pose Transfer

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_One-to-All_Animation_Alignment-Free_Character_Animation_and_Image_Pose_Transfer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_One-to-All_Animation_Alignment-Free_Character_Animation_and_Image_Pose_Transfer_CVPR_2026_paper.pdf
- Authors: Shi, Shijun, Xu, Jing, Li, Zhihang, Peng, Chunli, Yang, Xiaoda, Lu, Lijing, Hu, Kai, Zhang, Jiangning
- Local PDF: not downloaded

## Linked summary

- [[summaries/1390 - One-to-All Animation - Alignment-Free Character Animation and Image Pose Transfer]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Recent advances in diffusion models have greatly improved pose-driven character animation. However,
existing methods are limited to spatially aligned reference-pose pairs with matched skeletal
structures. Handling reference-pose misalignment remains unsolved. To address this, we present
One-to-All Animation, a unified framework for high-fidelity character animation and image pose
transfer for references with arbitrary layouts. First, to handle spatially misaligned reference, we
reformulate training as a self-supervised outpainting task that transforms diverse-layout reference
into a unified occluded-input format. Second, to process partially visible reference, we design a
reference extractor for comprehensive identity feature extraction. Further, we integrate hybrid
reference fusion attention to handle varying resolutions and dynamic sequence lengths. Finally, from
the perspective of generation quality, we introduce identity-robust pose control that decouples
appearance from skeletal structure to mitigate pose overfitting, and a token replace strategy for
coherent long-video generation. Extensive experiments show that our method outperforms existing
approaches. The code and model are available at https://github.com/ssj9596/One-to-All-Animation.

