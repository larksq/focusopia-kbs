---
doc_type: source
venue: CVPR 2026
paper_index: 532
---

# 0532. Refacade: Editing Object with Given Reference Texture

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Refacade_Editing_Object_with_Given_Reference_Texture_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Refacade_Editing_Object_with_Given_Reference_Texture_CVPR_2026_paper.pdf
- Authors: Huang, Youze, Ruan, Penghui, Zi, Bojia, Qi, Xianbiao, Wang, Jianan, Xiao, Rong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0532 - Refacade - Editing Object with Given Reference Texture]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-editing|Video Editing]]

## Abstract

Recent advances in diffusion models have brought remarkable progress in image and video editing, yet
some tasks remain underexplored. In this paper, we extend Object Retexture into video domain, which
transfers local textures from a reference object to a target object in images or videos. To perform
this task, a straightforward solution is to use ControlNet conditioned on the source structure and
the reference texture. However, this approach suffers from limited controllability due to two
reasons: conditioning on the raw reference image introduces unwanted structural information, and
this method fails to disentangle visual texture and structure information of the source. To address
this problem, we proposed a method, namely Refacade, that consists of two key designs to achieve
precise and controllable texture transfer in both images and videos. First, we employ a texture
remover trained on paired textured/untextured 3D mesh renderings to remove appearance information
while preserving geometry and motion of source videos. Second, we disrupt the reference's global
layout using a jigsaw permutation, encouraging the model to focus on local texture statistics rather
than global layout of object. Extensive experiments demonstrate superior visual quality, precise
editing, and controllability, outperforming strong baselines in both quantitative and human
evaluations.

