---
doc_type: short
full_text: sources/3282 - Multi-view Pyramid Transformer - Look Coarser to See Broader.md
---

# 3282. Multi-view Pyramid Transformer: Look Coarser to See Broader

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multi-view Pyramid Transformer: Look Coarser to See Broader
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kang_Multi-view_Pyramid_Transformer_Look_Coarser_to_See_Broader_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kang_Multi-view_Pyramid_Transformer_Look_Coarser_to_See_Broader_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose Multi-view Pyramid Transformer (MVP), a scalable multi-view transformer architecture that
directly reconstructs large 3D scenes from tens to hundreds of images in a single forward pass.
Drawing on the idea of "looking broader to see the whole, looking finer to see the details," MVP is
built on two core design principles: 1) a local-to-global inter-view hierarchy that gradually
broadens the model's perspective from local views to groups and ultimately the full scene, and 2) a
fine-to-coarse intra-view hierarchy that starts from detailed spatial representations and
progressively aggregates them into compact, information-dense tokens. This dual hierarchy achieves
both computational efficiency and representational richness, enabling fast reconstruction of large
and complex scenes. We validate MVP on diverse datasets and show that, when coupled with 3D Gaussian
Splatting as the underlying 3D representation, it achieves state-of-the-art generalizable
reconstruction quality while maintaining high efficiency and scalability across a wide range of view
configurations.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/3282 - Multi-view Pyramid Transformer - Look Coarser to See Broader]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kang, Gyeongjin, Yang, Seungkwon, Nam, Seungtae, Lee, Younggeun, Kim, Jungwoo, Park, Eunbyung

