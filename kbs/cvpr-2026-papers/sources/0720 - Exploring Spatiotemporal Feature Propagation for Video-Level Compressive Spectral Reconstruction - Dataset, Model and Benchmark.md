---
doc_type: source
venue: CVPR 2026
paper_index: 720
---

# 0720. Exploring Spatiotemporal Feature Propagation for Video-Level Compressive Spectral Reconstruction: Dataset, Model and Benchmark

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Exploring_Spatiotemporal_Feature_Propagation_for_Video-Level_Compressive_Spectral_Reconstruction_Dataset_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Exploring_Spatiotemporal_Feature_Propagation_for_Video-Level_Compressive_Spectral_Reconstruction_Dataset_CVPR_2026_paper.pdf
- Authors: Cai, Lijing, Shi, Zhan, Huang, Chenglong, Wu, Jinyao, Li, Qiping, Huo, Zikang, Chen, Linsen, Zi, Chongde, Cao, Xun
- Local PDF: not downloaded

## Linked summary

- [[summaries/0720 - Exploring Spatiotemporal Feature Propagation for Video-Level Compressive Spectral Reconstruction - Dataset, Model and Benchmark]]

## Concepts

- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Abstract

Recently, Spectral Compressive Imaging (SCI) has achieved remarkable success, unlocking significant
potential for dynamic spectral vision. However, existing reconstruction methods, primarily
image-based, suffer from two limitations: (i) Encoding process masks spatial-spectral features,
leading to uncertainty in reconstructing missing information from single compressed measurements,
and (ii) The frame-by-frame reconstruction paradigm fails to ensure temporal consistency, which is
crucial in the video perception. To address these challenges, this paper seeks to advance spectral
reconstruction from the image level to the video level, leveraging the complementary features and
temporal continuity across adjacent frames in dynamic scenes. Initially, we construct the first
high-quality dynamic hyperspectral image dataset (DynaSpec), comprising 30 sequences obtained
through frame-scanning acquisition. Subsequently, we propose the Propagation-Guided Spectral Video
Reconstruction Transformer (PG-SVRT), which employs a spatial-then-temporal attention to effectively
reconstruct spectral features from abundant video information, while using a bridged token to reduce
computational complexity. Finally, we conduct simulation experiments to assess the performance of
four SCI systems, and construct a DD-CASSI prototype for real-world data collection and
benchmarking. Extensive experiments demonstrate that PG-SVRT achieves superior performance in
reconstruction quality, spectral fidelity, and temporal consistency, while maintaining minimal
FLOPs.

