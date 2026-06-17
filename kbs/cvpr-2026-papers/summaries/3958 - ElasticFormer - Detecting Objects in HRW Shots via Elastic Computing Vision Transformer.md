---
doc_type: short
full_text: sources/3958 - ElasticFormer - Detecting Objects in HRW Shots via Elastic Computing Vision Transformer.md
---

# 3958. ElasticFormer: Detecting Objects in HRW Shots via Elastic Computing Vision Transformer

**Source type:** CVPR 2026 accepted paper
**Paper title:** ElasticFormer: Detecting Objects in HRW Shots via Elastic Computing Vision Transformer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_ElasticFormer_Detecting_Objects_in_HRW_Shots_via_Elastic_Computing_Vision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_ElasticFormer_Detecting_Objects_in_HRW_Shots_via_Elastic_Computing_Vision_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in gigapixel-level imaging have brought High-Resolution Wide shots to the forefront
of research. However, these images present significant challenges: extreme sparsity of foreground,
gigapixel-level resolutions and diverse target counts. This makes traditional close-up detectors
inaccurate and slow as they are overwhelmed by the background. Although previous research has
explored sparse backbones, their fixed sparsity patterns lack the adaptability required to handle
diverse target numbers. To address this, we introduce ElasticFormer, a sparse backbone that
dynamically allocates computational resources based on foreground proportion. After scoring windows
based on variance, proposed ElasticSelector module will predict the foreground proportion for top-k
selection. The mechanism guides the model to select target-containing windows, scaling resources in
areas where objects are clustered. We introduce a novel loss function combined with the 3-phase
training strategy for ElasticSelector, allowing it to function properly when bounding box
annotations are missing. A WSOD study is carried on PASCAL VOC 2007 to evaluate its extensibility.
Further, ElasticNet is created to verify its backbone-agnostic nature. In experiments on the PANDA
gigapixel benchmark, ElasticFormer reduces backbone FLOPs by 80% while achieving a significant
improvement in AP_ 50 when compared to fixed-ratio sparse methods.

## Key concepts

- [[concepts/remote-sensing-object-detection|Remote Sensing Object Detection]]

## Source note

- [[sources/3958 - ElasticFormer - Detecting Objects in HRW Shots via Elastic Computing Vision Transformer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Wenxi, Huang, Jingchen, Lyu, Chenyang, Liu, Moran, Lin, Haozhe, Ding, Guiguang, Guo, Yuchen

