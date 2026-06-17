---
doc_type: short
full_text: sources/2366 - URICA - A Uniformity Region Affine Identifier Capture Algorithm for Arbitrary Region Retrieval in Pathology Images.md
---

# 2366. URICA: A Uniformity Region Affine Identifier Capture Algorithm for Arbitrary Region Retrieval in Pathology Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** URICA: A Uniformity Region Affine Identifier Capture Algorithm for Arbitrary Region Retrieval in Pathology Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Su_URICA_A_Uniformity_Region_Affine_Identifier_Capture_Algorithm_for_Arbitrary_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Su_URICA_A_Uniformity_Region_Affine_Identifier_Capture_Algorithm_for_Arbitrary_CVPR_2026_paper.pdf

## Abstract-backed summary

Whole slide image (WSI) region retrieval remains an open challenge in computational pathology, as
existing methods struggle to represent and preserve information of all possible regions. Current
approaches that rely on fixed-size patches or slide-level retrieval are misaligned with real
clinical workflows, where pathologists often examine WSI regions of arbitrary orientations and sizes
rather than predefined patches or slides. In this work, we redefine WSI retrieval as a semantically
optimal matching problem between arbitrary regions under spatial transformations, which necessitates
a region-level representation that maintains semantic consistency. To fulfill this requirement, we
introduce semantic tessellation, which organizes patch units into flexible, geometry-aware region
descriptors. Building on this representation, we develop the affine identifier, a semantic signature
that enables rotation- and scale-consistent region matching. We further derive theoretical bounds
between the tessellation-derived descriptors and the ideal pixel-level semantic mask objective,
showing that they reliably approximate mask-based region similarity. Together, these components form
URICA, a theoretically grounded algorithm for robust WSI region retrieval. Experiments on large
public datasets demonstrate that URICA achieves strong and consistent performance across diverse WSI
retrieval tasks.

## Key concepts

- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/2366 - URICA - A Uniformity Region Affine Identifier Capture Algorithm for Arbitrary Region Retrieval in Pathology Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Su, Ri, Chen, Zhao, Cao, Caleb Chen, Chen, Lei

