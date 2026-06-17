---
doc_type: short
full_text: sources/1405 - 3D Gaussian Splatting at Arbitrary Resolutions with Compact Proxy Anchors.md
---

# 1405. 3D Gaussian Splatting at Arbitrary Resolutions with Compact Proxy Anchors

**Source type:** CVPR 2026 accepted paper
**Paper title:** 3D Gaussian Splatting at Arbitrary Resolutions with Compact Proxy Anchors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jeong_3D_Gaussian_Splatting_at_Arbitrary_Resolutions_with_Compact_Proxy_Anchors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jeong_3D_Gaussian_Splatting_at_Arbitrary_Resolutions_with_Compact_Proxy_Anchors_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite achieving high-quality rendering, 3D Gaussian Splatting suffers from aliasing when the
rendering resolution changes, as it is typically trained at a fixed resolution. To address this
limitation, we introduce a method that enables the model to generate resolution-adaptive 3D
Gaussians under arbitrary resolution changes. In particular, built upon Scaffold-GS, we enhance the
anchor feature representation by incorporating a resolution-embedding to encode continuous
resolution information. From these enhanced anchor features, a pixel coverage gate dynamically forms
resolution-adaptive 3D Gaussians. Furthermore, we drastically reduce storage requirements by
selecting a compact subset of proxy anchors and designing a residual anchor predictor that
reconstructs the unselected leaf anchors based on the proxy anchors, enabling faithful scene
representation without compromising visual fidelity. As a result, our method provides continuous and
alias-free rendering across resolutions while maintaining practical scalability and memory
efficiency. Extensive experiments across diverse resolution ranges demonstrate that our approach
achieves an optimal balance between fidelity and memory, enabling practical arbitrary-resolution
view synthesis even in resource-constrained settings.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/1405 - 3D Gaussian Splatting at Arbitrary Resolutions with Compact Proxy Anchors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jeong, Mingyun, Yoon, Seongro, Bremond, Francois, Cho, Donghyeon

