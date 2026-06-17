---
doc_type: short
full_text: sources/0773 - Pano3DComposer - Feed-Forward Compositional 3D Scene Generation from Single Panoramic Image.md
---

# 0773. Pano3DComposer: Feed-Forward Compositional 3D Scene Generation from Single Panoramic Image

**Source type:** CVPR 2026 accepted paper
**Paper title:** Pano3DComposer: Feed-Forward Compositional 3D Scene Generation from Single Panoramic Image
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qiu_Pano3DComposer_Feed-Forward_Compositional_3D_Scene_Generation_from_Single_Panoramic_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qiu_Pano3DComposer_Feed-Forward_Compositional_3D_Scene_Generation_from_Single_Panoramic_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Current compositional image-to-3D scene generation approaches construct 3D scenes by time-consuming
iterative layout optimization or inflexible joint object-layout generation. Moreover, most methods
rely on limited field-of-view perspective images, hindering the creation of complete 360^\circ
environments. To address these limitations, we design Pano3DComposer, an efficient feed-forward
framework for panoramic images. To decouple object generation from layout estimation, we propose a
plug-and-play Object-World Transformation Predictor. This module converts the 3D objects generated
by off-the-shelf image-to-3D models from local to world coordinates. To achieve this, we adapt the
VGGT architecture to Alignment-VGGT by using target object crop, multi-view object renderings and
camera parameters to predict the transformation. The predictor is trained using pseudo-geometric
supervision to address the shape discrepancy between generated and ground-truth objects. For input
images from unseen domains, we further introduce a Coarse-to-Fine (C2F) alignment mechanism for
Pano3DComposer that iteratively refines geometric consistency with feedback of scene rendering. Our
method achieves superior geometric accuracy for image/text-to-3D tasks on synthetic and real-world
datasets. It can generate a high-fidelity 3D scene in approximately 20 seconds on an RTX 4090 GPU.
The code will be released if accepted.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0773 - Pano3DComposer - Feed-Forward Compositional 3D Scene Generation from Single Panoramic Image]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qiu, Zidian, Wu, Ancong

