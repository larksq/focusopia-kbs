---
doc_type: short
full_text: sources/1326 - Breaking the Scalability Limit of Multi-Projector Calibration with Embedded Cameras.md
---

# 1326. Breaking the Scalability Limit of Multi-Projector Calibration with Embedded Cameras

**Source type:** CVPR 2026 accepted paper
**Paper title:** Breaking the Scalability Limit of Multi-Projector Calibration with Embedded Cameras
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kawano_Breaking_the_Scalability_Limit_of_Multi-Projector_Calibration_with_Embedded_Cameras_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kawano_Breaking_the_Scalability_Limit_of_Multi-Projector_Calibration_with_Embedded_Cameras_CVPR_2026_paper.pdf

## Abstract-backed summary

Conventional multi-projector calibration requires projecting and capturing structured light patterns
for each projector sequentially, causing calibration time and effort to increase linearly with the
number of projectors. This scalability bottleneck has long limited the deployment of large-scale
projection mapping systems. We present a new calibration framework that breaks this limitation by
embedding cameras into the surface of the calibration target. The embedded cameras directly capture
the incoming projection light, enabling the separation of simultaneously projected structured light
patterns from multiple projectors according to their incident directions. Our method establishes
correspondences between the optical centers of the embedded cameras and the projector pixels,
allowing the intrinsic and extrinsic parameters of all projectors to be simultaneously estimated. We
further introduce a correction technique for small misalignments between the calibration board and
camera optical centers. As a result, our system achieves calibration accuracy comparable to
conventional methods while reducing the required number of projection-capture cycles from linear to
nearly constant with respect to the number of projectors, dramatically improving scalability for
dense multi-projector systems with overlapping projection regions, such as high-brightness stacking,
super-resolution, light-field, and shadow-suppression displays.

## Key concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/1326 - Breaking the Scalability Limit of Multi-Projector Calibration with Embedded Cameras]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kawano, Takumi, Miura, Kohei, Iwai, Daisuke

