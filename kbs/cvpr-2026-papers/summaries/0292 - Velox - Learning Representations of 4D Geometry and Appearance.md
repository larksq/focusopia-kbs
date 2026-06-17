---
doc_type: short
full_text: sources/0292 - Velox - Learning Representations of 4D Geometry and Appearance.md
---

# 0292. Velox: Learning Representations of 4D Geometry and Appearance

**Source type:** CVPR 2026 accepted paper
**Paper title:** Velox: Learning Representations of 4D Geometry and Appearance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Malik_Velox_Learning_Representations_of_4D_Geometry_and_Appearance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Malik_Velox_Learning_Representations_of_4D_Geometry_and_Appearance_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce a framework for learning latent representations of 4D objects which are descriptive,
faithfully capturing object geometry and appearance; compressive, aiding in downstream efficiency;
and accessible, requiring minimal input, i.e., an unstructured dynamic point cloud, to construct.
Specifically, Velox trains an encoder to compress spatiotemporal color point clouds into a set of
dynamic tokens. These tokens are supervised using two complementary decoders: a 4D surface decoder,
which models the time-varying surface distribution capturing the geometry; and a Gaussian decoder,
which maps the tokens to 3D Gaussians, helping learn appearance. To demonstrate the utility of our
representation, we evaluate it across three downstream tasks: video-to-4D generation, 3D tracking,
and cloth simulation via image-to-4D generation, and observe strong performances in all settings.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]

## Source note

- [[sources/0292 - Velox - Learning Representations of 4D Geometry and Appearance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Malik, Anagh, Chan, Dorian, Zhao, Xiaoming, Lindell, David B., Tuzel, Oncel, Chang, Jen-Hao Rick

