---
doc_type: short
full_text: sources/2242 - XPaintNet - An eXtreme Lightweight Framework for Stereoscopic Conversion without Inpainting Network.md
---

# 2242. XPaintNet: An eXtreme Lightweight Framework for Stereoscopic Conversion without Inpainting Network

**Source type:** CVPR 2026 accepted paper
**Paper title:** XPaintNet: An eXtreme Lightweight Framework for Stereoscopic Conversion without Inpainting Network
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yoon_XPaintNet_An_eXtreme_Lightweight_Framework_for_Stereoscopic_Conversion_without_Inpainting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yoon_XPaintNet_An_eXtreme_Lightweight_Framework_for_Stereoscopic_Conversion_without_Inpainting_CVPR_2026_paper.pdf

## Abstract-backed summary

With the rapid growth of stereoscopic 3D devices, real-time stereoscopic conversion has become
increasingly essential. However, most existing approach rely on depth estimation, forward warping,
and heavy inpainting network, resulting in high computational cost and artifacts near occlusion
boundaries. Diffusion-based models have also been explored, but they suffer from iterative sampling
and geometric inconsistency, making them unsuitable for real-time deployment. To address these
issues, we propose Bi-Warp, a simple yet effective approach that synthesizes the right view without
inpainting network by leveraging warping operations. Our approach estimates backward flow,
approximates the corresponding forward flow, and generates two candidate right views via
bidirectional warping. A learnable mask adaptively fuses the candidates, preserving left-right
geometric consistency. Building on Bi-Warp, we introduce XPaintNet, a lightweight network that
achieves comparable visual quality to state-of-the-art methods while maintaining real-time
performance over 100 FPS at 2K resolution.

## Key concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]

## Source note

- [[sources/2242 - XPaintNet - An eXtreme Lightweight Framework for Stereoscopic Conversion without Inpainting Network]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yoon, Kihwan, Shin, Juyeon, Kang, Jungheum, Kim, Sijung, Jeon, Minyong

