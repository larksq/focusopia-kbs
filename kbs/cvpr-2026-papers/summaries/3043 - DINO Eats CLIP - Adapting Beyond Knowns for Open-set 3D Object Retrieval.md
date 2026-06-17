---
doc_type: short
full_text: sources/3043 - DINO Eats CLIP - Adapting Beyond Knowns for Open-set 3D Object Retrieval.md
---

# 3043. DINO Eats CLIP: Adapting Beyond Knowns for Open-set 3D Object Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** DINO Eats CLIP: Adapting Beyond Knowns for Open-set 3D Object Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_DINO_Eats_CLIP_Adapting_Beyond_Knowns_for_Open-set_3D_Object_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_DINO_Eats_CLIP_Adapting_Beyond_Knowns_for_Open-set_3D_Object_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision foundation models have shown great promise for open-set 3D object retrieval (3DOR) through
efficient adaptation to multi-view images. Leveraging semantically aligned latent space, previous
work typically adapts the CLIP encoder to build view-based 3D descriptors. Despite CLIP's strong
generalization ability, its lack of fine-grainedness prompted us to explore the potential of a more
recent self-supervised encoder--DINO. To address this, we propose DINO Eats CLIP (DEC), a novel
framework for dynamic multi-view integration that is regularized by synthesizing data for unseen
classes. We first find that simply mean-pooling over view features from a frozen DINO backbone gives
decent performance. Yet, further adaptation causes severe overfitting on average view patterns of
known classes. To combat it, we then design a module named Chunking and Adapting Module (CAM). It
segments multi-view images into chunks and dynamically integrates local view relations, yielding
more robust features than the standard pooling strategy. Finally, we propose Virtual Feature
Synthesis (VFS) module to mitigate bias towards known categories explicitly. Under the hood, VFS
leverages CLIP's broad, pre-aligned vision-language space to synthesize virtual features for unseen
classes. By exposing DEC to these virtual features, we greatly enhance its open-set discrimination
capacity. Extensive experiments on standard open-set 3DOR benchmarks demonstrate its superior
efficacy.

## Key concepts

- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3043 - DINO Eats CLIP - Adapting Beyond Knowns for Open-set 3D Object Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Xinwei, Zheng, Yansong, Han, Qianru, Wang, Zhichuan, Cai, Yuxuan, Zhou, Yang, Xia, Jingbo, Wang, Yulong, Xiang, Jinhai, Bai, Xiang

