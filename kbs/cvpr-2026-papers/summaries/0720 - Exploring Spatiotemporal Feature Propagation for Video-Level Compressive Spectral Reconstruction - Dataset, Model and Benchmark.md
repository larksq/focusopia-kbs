---
doc_type: short
full_text: sources/0720 - Exploring Spatiotemporal Feature Propagation for Video-Level Compressive Spectral Reconstruction - Dataset, Model and Benchmark.md
---

# 0720. Exploring Spatiotemporal Feature Propagation for Video-Level Compressive Spectral Reconstruction: Dataset, Model and Benchmark

**Source type:** CVPR 2026 accepted paper
**Paper title:** Exploring Spatiotemporal Feature Propagation for Video-Level Compressive Spectral Reconstruction: Dataset, Model and Benchmark
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Exploring_Spatiotemporal_Feature_Propagation_for_Video-Level_Compressive_Spectral_Reconstruction_Dataset_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Exploring_Spatiotemporal_Feature_Propagation_for_Video-Level_Compressive_Spectral_Reconstruction_Dataset_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/0720 - Exploring Spatiotemporal Feature Propagation for Video-Level Compressive Spectral Reconstruction - Dataset, Model and Benchmark]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Lijing, Shi, Zhan, Huang, Chenglong, Wu, Jinyao, Li, Qiping, Huo, Zikang, Chen, Linsen, Zi, Chongde, Cao, Xun

