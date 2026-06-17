---
doc_type: short
full_text: sources/1979 - LitePT - Lighter Yet Stronger Point Transformer.md
---

# 1979. LitePT: Lighter Yet Stronger Point Transformer

**Source type:** CVPR 2026 accepted paper
**Paper title:** LitePT: Lighter Yet Stronger Point Transformer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yue_LitePT_Lighter_Yet_Stronger_Point_Transformer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yue_LitePT_Lighter_Yet_Stronger_Point_Transformer_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern neural architectures for 3D point cloud processing contain both convolutional layers and
attention blocks, but the best way to assemble them remains unclear. We analyse the role of
different computational blocks in 3D point cloud networks and find an intuitive behaviour:
convolution is adequate to extract low-level geometry at high-resolution in early layers, where
attention is expensive without bringing any benefits; attention captures high-level semantics and
context in low-resolution, deep layers more efficiently. Guided by this design principle, we propose
a new, improved 3D point cloud backbone that employs convolutions in early stages and switches to
attention for deeper layers. To avoid the loss of spatial layout information when discarding
redundant convolution layers, we introduce a novel, parameter-free 3D positional encoding,
PointROPE. The resulting LitePT model has 3.6x fewer parameters, runs 2x faster, and uses 2x less
memory than the state-of-the-art Point Transformer V3, but nonetheless matches or outperforms it on
a range of tasks and datasets.

## Key concepts

- [[concepts/point-cloud-understanding|Point Cloud Understanding]]

## Source note

- [[sources/1979 - LitePT - Lighter Yet Stronger Point Transformer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yue, Yuanwen, Robert, Damien, Wang, Jianyuan, Hong, Sunghwan, Wegner, Jan Dirk, Rupprecht, Christian, Schindler, Konrad

