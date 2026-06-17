---
doc_type: short
full_text: sources/3172 - BEA-GS - BEyond RAdiance Supervision in 3DGS for Precise Object Extraction.md
---

# 3172. BEA-GS: BEyond RAdiance Supervision in 3DGS for Precise Object Extraction

**Source type:** CVPR 2026 accepted paper
**Paper title:** BEA-GS: BEyond RAdiance Supervision in 3DGS for Precise Object Extraction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mazzucchelli_BEA-GS_BEyond_RAdiance_Supervision_in_3DGS_for_Precise_Object_Extraction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mazzucchelli_BEA-GS_BEyond_RAdiance_Supervision_in_3DGS_for_Precise_Object_Extraction_CVPR_2026_paper.pdf

## Abstract-backed summary

Most Gaussian Splatting techniques that provide a 3D semantic representation of the scene don't
optimize the underlying 3D geometry of the scene. This makes object-level editing or asset
extraction challenging. Recent methods, like COBGS, Trace3D, and ObjectGS, acknowledge this
limitation and propose approaches that modify the geometry of the scene to represent the underlying
semantics. We go a step further and propose a novel solution that provides near perfect boundaries
in object extraction. We do so by introducing two new losses in the optimization that take care of:
1. Modifying the geometry of visible Gaussians to respect semantic boundaries, and, 2. Modifying the
geometry of non-visible Gaussians that appear once the object is extracted. Our first loss
propagates gradients directly through the rasterization to allow for seamless integration within the
optimization of the Gaussian parameters. Our second loss also propagates gradients to the Gaussian
parameters, but does so without passing through the rasterization. This allows it to modify the
geometry of the scene, even if not much transmittance arrives to a Gaussian (partial or
non-visible). Exhaustive comparisons to 12 state of the art methods over 4 datasets, using six
metrics, demonstrate that our approach produces overall the best boundary segmentation to date.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/hdr-imaging|HDR Imaging]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/3172 - BEA-GS - BEyond RAdiance Supervision in 3DGS for Precise Object Extraction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mazzucchelli, Alessio, Naranjo-Almeida, Maria, Bustos-Sanchez, Jorge, Dimiccoli, Mariella, Moreno-Noguer, Francesc, Sanchez-Riera, Jordi, Penate-Sanchez, Adrian

