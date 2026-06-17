---
doc_type: short
full_text: sources/3836 - HumanNOVA - Photorealistic, Universal and Rapid 3D Human Avatar Modeling from a Single Image.md
---

# 3836. HumanNOVA: Photorealistic, Universal and Rapid 3D Human Avatar Modeling from a Single Image

**Source type:** CVPR 2026 accepted paper
**Paper title:** HumanNOVA: Photorealistic, Universal and Rapid 3D Human Avatar Modeling from a Single Image
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_HumanNOVA_Photorealistic_Universal_and_Rapid_3D_Human_Avatar_Modeling_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_HumanNOVA_Photorealistic_Universal_and_Rapid_3D_Human_Avatar_Modeling_from_CVPR_2026_paper.pdf

## Abstract-backed summary

In this paper, we present HumanNOVA, a photorealistic, universal, and rapid model for generating 3D
human avatars from a single RGB image. Achieving both photorealism and generalization is challenging
due to the scarcity of diverse, high-quality 3D human data. To address this, we build a scalable
data generation pipeline that follows two strategies. The first one is to leverage existing rigged
assets and animate them with extensive poses from daily life. The second strategy is to utilize
existing multi-camera captures of humans and employ fitting to generate more diverse views for
training. These two strategies enable us to scale up to 100k assets, significantly enhancing both
the quantity and the diversity of data for robust model training. In terms of the architecture,
HumanNOVA adopts a feed-forward, token-conditioned avatar modeling framework that allows fast
inference in less than one second and requires no test-time optimization. Given an input image and
an estimated simplified human mesh (SMPL) without detailed geometry or appearance, the model first
encodes both inputs into compact token representations. These tokens then act as conditioning
signals and are fused through cross-attention to construct a triplane-based 3D avatar
representation. Extensive experiments on multiple benchmarks demonstrate the superiority of our
approach, both quantitatively and qualitatively, as well as its robustness under diverse input image
conditions. Project page at https://HumanNOVA.github.io.

## Key concepts

- [[concepts/3d-human-avatars|3D Human Avatars]]
- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/animatable-avatars|Animatable Avatars]]
- [[concepts/human-avatars|Human Avatars]]

## Source note

- [[sources/3836 - HumanNOVA - Photorealistic, Universal and Rapid 3D Human Avatar Modeling from a Single Image]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Hezhen, Zhao, Wangbo, Guo, Lanqing, Jiang, Hanwen, Liu, Jonathan C., Fan, Zhiwen, Wang, Kai, Wang, Zhangyang, Pavlakos, Georgios

