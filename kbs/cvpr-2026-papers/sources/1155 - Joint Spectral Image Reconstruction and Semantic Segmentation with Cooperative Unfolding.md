---
doc_type: source
venue: CVPR 2026
paper_index: 1155
---

# 1155. Joint Spectral Image Reconstruction and Semantic Segmentation with Cooperative Unfolding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_Joint_Spectral_Image_Reconstruction_and_Semantic_Segmentation_with_Cooperative_Unfolding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_Joint_Spectral_Image_Reconstruction_and_Semantic_Segmentation_with_Cooperative_Unfolding_CVPR_2026_paper.pdf
- Authors: He, Zijun, Wang, Ping, Wang, Xiaodong, Chen, Chang, Yuan, Xin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1155 - Joint Spectral Image Reconstruction and Semantic Segmentation with Cooperative Unfolding]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Coded Aperture Snapshot Spectral Imaging (CASSI) is an emerging hyperspectral image (HSI)
acquisition technique for downstream semantic segmentation. Due to the ill-posedness nature of CASSI
systems, typical solutions are compelled to conduct a two-stage reconstruction-then-segmentation
pipeline, namely viewing them as two separate tasks. However, we observe that such two tasks are
interrelated and mutually reinforcing for representation learning, and thus separating them limits
the overall accuracy and efficiency. To this end, we propose the first Cooperative
Reconstruction-Segmentation Deep Unfolding Network (CRSDUN) to solve the reconstruction and
segmentation tasks in parallel. To make the two mutually reinforcing, we introduce the
Cross-Aggregated Super-Token Attention (CASTA) mechanism to enhance the representation interactions
between HSI reconstruction and semantic segmentation. Extensive experiments on both synthetic and
real-world HSI reconstruction-segmentation datasets demonstrate that our method achieves
state-of-the-art in both spectral reconstruction and semantic segmentation. The code is available at
\href https://github.com/zjhe02/CRSDUN https://github.com/zjhe02/CRSDUN .

