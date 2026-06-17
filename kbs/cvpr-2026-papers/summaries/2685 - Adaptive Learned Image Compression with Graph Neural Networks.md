---
doc_type: short
full_text: sources/2685 - Adaptive Learned Image Compression with Graph Neural Networks.md
---

# 2685. Adaptive Learned Image Compression with Graph Neural Networks

**Source type:** CVPR 2026 accepted paper
**Paper title:** Adaptive Learned Image Compression with Graph Neural Networks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Adaptive_Learned_Image_Compression_with_Graph_Neural_Networks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Adaptive_Learned_Image_Compression_with_Graph_Neural_Networks_CVPR_2026_paper.pdf

## Abstract-backed summary

Efficient image compression relies on modeling both local and global redundancy. Most
state-of-the-art (SOTA) learned image compression (LIC) methods are based on CNNs or Transformers,
which are inherently rigid. Standard CNN kernels and window-based attention mechanisms impose fixed
receptive fields and static connectivity patterns, which potentially couple non-redundant pixels
simply due to their proximity in Euclidean space. This rigidity limits the model's ability to
adaptively capture spatially varying redundancy across the image, particularly at the global level.
To overcome these limitations, we propose a content-adaptive image compression framework based on
Graph Neural Networks (GNNs). Specifically, our approach constructs dual-scale graphs that enable
flexible, data-driven receptive fields. Furthermore, we introduce adaptive connectivity by
dynamically adjusting the number of neighbors for each node based on local content complexity. These
innovations empower our Graph-based Learned Image Compression (GLIC) model to effectively model
diverse redundancy patterns across images, leading to more efficient and adaptive compression.
Experiments demonstrate that GLIC achieves state-of-the-art performance, achieving BD-rate
reductions of 19.29%, 21.69%, and 18.71% relative to VTM-9.1 on Kodak, Tecnick, and CLIC,
respectively. Code will be released at https://github.com/UnoC-727/GLIC.

## Key concepts

- [[concepts/image-compression|Image Compression]]
- [[concepts/learned-image-compression|Learned Image Compression]]
- [[concepts/neural-compression|Neural Compression]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/2685 - Adaptive Learned Image Compression with Graph Neural Networks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Yunuo, He, Bing, Lyu, Zezheng, Hu, Hongwei, Gu, Qunshan, Tian, Yuan, Lu, Guo

