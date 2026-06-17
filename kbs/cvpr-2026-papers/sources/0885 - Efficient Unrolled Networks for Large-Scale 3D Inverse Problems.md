---
doc_type: source
venue: CVPR 2026
paper_index: 885
---

# 0885. Efficient Unrolled Networks for Large-Scale 3D Inverse Problems

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Vo_Efficient_Unrolled_Networks_for_Large-Scale_3D_Inverse_Problems_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Vo_Efficient_Unrolled_Networks_for_Large-Scale_3D_Inverse_Problems_CVPR_2026_paper.pdf
- Authors: Vo, Romain, Tachella, Julián
- Local PDF: not downloaded

## Linked summary

- [[summaries/0885 - Efficient Unrolled Networks for Large-Scale 3D Inverse Problems]]

## Concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/medical-imaging|Medical Imaging]]

## Abstract

Deep learning-based methods have revolutionized the field of imaging inverse problems, yielding
state-of-the-art performance across various imaging domains. The best performing networks
incorporate the imaging operator within the network architecture, typically in the form of deep
unrolling. However, in large-scale problems, such as 3D imaging, most existing methods fail to
incorporate the operator in the architecture due to the prohibitive amount of memory required by
global forward operators, which hinders typical patching strategies. In this work, we present a
domain partitioning strategy and normal operator approximations that enable the training of
end-to-end reconstruction models incorporating forward operators of arbitrarily large problems into
their architecture. The proposed method achieves state-of-the-art performance on 3D X-ray cone-beam
tomography and 3D multi-coil accelerated MRI, while requiring only a single GPU for both training
and inference.

