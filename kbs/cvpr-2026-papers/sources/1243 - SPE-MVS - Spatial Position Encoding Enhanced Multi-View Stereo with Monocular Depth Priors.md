---
doc_type: source
venue: CVPR 2026
paper_index: 1243
---

# 1243. SPE-MVS: Spatial Position Encoding Enhanced Multi-View Stereo with Monocular Depth Priors

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_SPE-MVS_Spatial_Position_Encoding_Enhanced_Multi-View_Stereo_with_Monocular_Depth_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_SPE-MVS_Spatial_Position_Encoding_Enhanced_Multi-View_Stereo_with_Monocular_Depth_CVPR_2026_paper.pdf
- Authors: Wang, Shaoqian, Sun, Jiadai, Hou, Bosen, Wang, Qiang, Fan, Bin, Li, Bo, Lu, Bin, Dai, Yuchao
- Local PDF: not downloaded

## Linked summary

- [[summaries/1243 - SPE-MVS - Spatial Position Encoding Enhanced Multi-View Stereo with Monocular Depth Priors]]

## Concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

Learning-based Multi-View Stereo (MVS) methods have become the mainstream in the field, relying on
the construction of cost Learning-based Multi-View Stereo (MVS) methods have become the mainstream
in the field, relying on the construction of cost volumes through multi-view feature similarity
computation. However, existing methods depend heavily on photometric consistency across views,
leading to poor performance in challenging regions. To overcome this limitation, we propose SPE-MVS,
a novel MVS framework enhanced with Spatial Position Encoding (SPE). The SPE represents the 3D
positional information of pixels in each image within a unified metric space, constructed using
monocular depth priors. We integrate the SPE alongside image data as input and introduce a
Photometric-Spatial Hybrid Feature Extractor, along with an SPE-enhanced cost volume construction
module. These components incorporate spatial position-based similarity computation, substantially
improving robustness in challenging areas. Furthermore, we propose a Monocular Depth-guided
Enhancement (MDGE) module that enhances depth probability map using monocular depth priors, thereby
further boosting the depth estimation performance. Extensive experiments demonstrate that our method
significantly improves reconstruction quality in difficult regions and achieves state-of-the-art
(SOTA) performance on multiple benchmarks. The code will be released at
https://github.com/bdwsq1996/SPE-MVS.

