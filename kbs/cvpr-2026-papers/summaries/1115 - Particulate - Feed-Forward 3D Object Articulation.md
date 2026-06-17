---
doc_type: short
full_text: sources/1115 - Particulate - Feed-Forward 3D Object Articulation.md
---

# 1115. Particulate: Feed-Forward 3D Object Articulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Particulate: Feed-Forward 3D Object Articulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Particulate_Feed-Forward_3D_Object_Articulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Particulate_Feed-Forward_3D_Object_Articulation_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce Particulate, a feed-forward model that, given a 3D mesh of an object, infers its
articulations, including its 3D parts, their kinematic structure, and the motion constraints. The
model is based on a transformer network, the Part Articulation Transformer, which predicts all these
parameters for all joints. We train the network end-to-end on a diverse collection of articulated 3D
assets from public datasets. During inference, Particulate maps the output of the network back to
the input mesh, yielding a fully articulated 3D model in seconds, much faster than prior approaches
that require per-object optimization. Particulate also works on AI-generated 3D assets, enabling the
generation of articulated 3D objects from a single (real or synthetic) image when combined with an
off-the-shelf image-to-3D model. We further introduce a new challenging benchmark for 3D
articulation estimation curated from high-quality public 3D assets, and redesign the evaluation
protocol to be more consistent with human preferences. Empirically, Particulate significantly
outperforms state-of-the-art approaches.

## Key concepts

- [[concepts/3d-hand-modeling|3D Hand Modeling]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/articulated-object-reconstruction|Articulated Object Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]

## Source note

- [[sources/1115 - Particulate - Feed-Forward 3D Object Articulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Ruining, Yao, Yuxin, Zheng, Chuanxia, Rupprecht, Christian, Lasenby, Joan, Wu, Shangzhe, Vedaldi, Andrea

