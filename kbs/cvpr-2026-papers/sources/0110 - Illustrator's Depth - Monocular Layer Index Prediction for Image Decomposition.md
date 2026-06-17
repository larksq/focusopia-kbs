---
doc_type: source
venue: CVPR 2026
paper_index: 110
---

# 0110. Illustrator's Depth: Monocular Layer Index Prediction for Image Decomposition

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Maruani_Illustrators_Depth_Monocular_Layer_Index_Prediction_for_Image_Decomposition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Maruani_Illustrators_Depth_Monocular_Layer_Index_Prediction_for_Image_Decomposition_CVPR_2026_paper.pdf
- Authors: Maruani, Nissim, Zhang, Peiying, Chaudhuri, Siddhartha, Fisher, Matthew, Zhao, Nanxuan, Kim, Vladimir G., Alliez, Pierre, Desbrun, Mathieu, Yifan, Wang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0110 - Illustrator's Depth - Monocular Layer Index Prediction for Image Decomposition]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/image-vectorization|Image Vectorization]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

We introduce Illustrator's Depth, a novel definition of depth that addresses a key challenge in
digital content creation: decomposing flat images into editable, ordered layers. Inspired by an
artist's compositional process, illustrator's depth infers a layer index for each pixel, forming an
interpretable image decomposition through a discrete, globally consistent ordering of elements
optimized for editability. We also propose and train a neural network using a curated dataset of
layered vector graphics to predict layering directly from raster inputs. Our layer index inference
unlocks a range of powerful downstream applications. In particular, it significantly outperforms
state-of-the-art baselines for image vectorization while also enabling high-fidelity
text-to-vector-graphics generation, automatic 3D relief generation from 2D images, and intuitive
depth-aware editing. By reframing depth from a physical quantity to a creative abstraction,
illustrator's depth prediction offers a new foundation for editable image decomposition.

