---
doc_type: short
full_text: sources/0930 - DiffBMP - Differentiable Rendering with Bitmap Primitives.md
---

# 0930. DiffBMP: Differentiable Rendering with Bitmap Primitives

**Source type:** CVPR 2026 accepted paper
**Paper title:** DiffBMP: Differentiable Rendering with Bitmap Primitives
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hong_DiffBMP_Differentiable_Rendering_with_Bitmap_Primitives_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hong_DiffBMP_Differentiable_Rendering_with_Bitmap_Primitives_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce **DiffBMP**, a scalable and efficient differentiable rendering engine for a collection
of bitmap images. Our work addresses a limitation that traditional differentiable renderers are
constrained to vector graphics, given that most images in the world are bitmaps. Our core
contribution is a highly parallelized rendering pipeline, featuring a custom CUDA implementation for
calculating gradients. This system can, for example, optimize the position, rotation, scale, color,
and opacity of thousands of bitmap primitives all in under 1 min using a consumer GPU. We employ and
validate several techniques to facilitate the optimization: soft rasterization via Gaussian blur,
structure-aware initialization, noisy canvas, and specialized losses/heuristics for videos or
spatially constrained images. We demonstrate DiffBMP is not just an isolated tool, but a practical
one designed to integrate into creative workflows. It supports exporting compositions to a native,
layered file format, and the entire framework is publicly accessible via an easy-to-hack Python
package.

## Key concepts

- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0930 - DiffBMP - Differentiable Rendering with Bitmap Primitives]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hong, Seongmin, Kim, Junghun James, Kim, Daehyeop, Chung, Insoo, Chun, Se Young

