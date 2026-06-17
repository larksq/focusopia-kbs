---
doc_type: short
full_text: sources/2156 - PackUV - Packed Gaussian UV Maps for 4D Volumetric Video.md
---

# 2156. PackUV: Packed Gaussian UV Maps for 4D Volumetric Video

**Source type:** CVPR 2026 accepted paper
**Paper title:** PackUV: Packed Gaussian UV Maps for 4D Volumetric Video
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Rai_PackUV_Packed_Gaussian_UV_Maps_for_4D_Volumetric_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Rai_PackUV_Packed_Gaussian_UV_Maps_for_4D_Volumetric_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Volumetric videos offer immersive 4D experiences, but remain difficult to reconstruct, store, and
stream at scale. Existing Gaussian Splatting based methods achieve high-quality reconstruction but
break down on long sequences, temporal inconsistency, and fail under large motions and
disocclusions. Moreover, their outputs are typically incompatible with conventional video coding
pipelines, preventing practical applications. We introduce PackUV, a novel 4D Gaussian
representation that maps all Gaussian attributes into a sequence of structured, multi-scale UV
atlas, enabling compact, image-native storage. To fit this representation from multi-view videos, we
propose PackUV-GS, a temporally consistent fitting method that directly optimizes Gaussian
parameters in the UV domain. A flow-guided Gaussian labeling and video keyframing module identifies
dynamic Gaussians, stabilizes static regions, and preserves temporal coherence even under large
motions and disocclusions. The resulting UV atlas format is the first unified volumetric video
representation compatible with standard video codecs (e.g., HEVC, FFV1) without losing quality,
enabling efficient streaming within existing multimedia infrastructure. To evaluate long-duration
volumetric capture, we present PackUV-2B, the largest multi-view 4D dataset to date, featuring more
than 50 synchronized 360 cameras, substantial motion, and frequent disocclusions across 100
sequences and 2B (billion) frames. Extensive experiments demonstrate that our method surpasses
existing baselines in rendering fidelity while scaling to sequences up to 30 minutes with consistent
quality.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]

## Source note

- [[sources/2156 - PackUV - Packed Gaussian UV Maps for 4D Volumetric Video]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Rai, Aashish, Xing, Angela, Agarwal, Anushka, Cong, Xiaoyan, Li, Zekun, Lu, Tao, Prakash, Aayush, Sridhar, Srinath

