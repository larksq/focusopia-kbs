---
doc_type: short
full_text: sources/1773 - ELiC - Efficient LiDAR Geometry Compression via Cross-Bit-depth Feature Propagation and Bag-of-Encoders.md
---

# 1773. ELiC: Efficient LiDAR Geometry Compression via Cross-Bit-depth Feature Propagation and Bag-of-Encoders

**Source type:** CVPR 2026 accepted paper
**Paper title:** ELiC: Efficient LiDAR Geometry Compression via Cross-Bit-depth Feature Propagation and Bag-of-Encoders
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_ELiC_Efficient_LiDAR_Geometry_Compression_via_Cross-Bit-depth_Feature_Propagation_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_ELiC_Efficient_LiDAR_Geometry_Compression_via_Cross-Bit-depth_Feature_Propagation_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Hierarchical LiDAR geometry compression encodes voxel occupancies from low to high bit-depths, yet
prior methods treat each depth independently and re-estimate local context from coordinates at every
level, limiting compression efficiency. We present ELiC, a real-time framework that combines
cross-bit-depth feature propagation, a Bag-of-Encoders (BoE) selection scheme, and a
Morton-order-preserving hierarchy. Cross-bit-depth propagation reuses features extracted at denser,
lower depths to support prediction at sparser, higher depths. BoE selects, per depth, the most
suitable coding network from a small pool, adapting capacity to observed occupancy statistics
without training a separate model for each level. The Morton hierarchy maintains global Z-order
across depth transitions, eliminating per-level sorting and reducing latency. Together these
components improve entropy modeling and computation efficiency, yielding state-of-the-art
compression at real-time throughput on Ford and SemanticKITTI. Code and pretrained models are
available at http://github.com/moolgom/ELiCv1.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/1773 - ELiC - Efficient LiDAR Geometry Compression via Cross-Bit-depth Feature Propagation and Bag-of-Encoders]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Junsik, Bang, Gun, Kim, Soowoong

