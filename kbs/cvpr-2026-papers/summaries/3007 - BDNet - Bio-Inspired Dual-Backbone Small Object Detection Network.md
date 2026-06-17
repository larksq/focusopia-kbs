---
doc_type: short
full_text: sources/3007 - BDNet - Bio-Inspired Dual-Backbone Small Object Detection Network.md
---

# 3007. BDNet:Bio-Inspired Dual-Backbone Small Object Detection Network

**Source type:** CVPR 2026 accepted paper
**Paper title:** BDNet:Bio-Inspired Dual-Backbone Small Object Detection Network
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guan_BDNetBio-Inspired_Dual-Backbone_Small_Object_Detection_Network_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guan_BDNetBio-Inspired_Dual-Backbone_Small_Object_Detection_Network_CVPR_2026_paper.pdf

## Abstract-backed summary

In remote sensing images, small objects often exhibit low color contrast and blurred edges, leading
to suboptimal feature extraction. Physiological studies indicate that the LGN/V1-V2-V4 pathway
provides color-opponent sensitivity and hierarchical enhancement for color information extraction,
whereas the V1-V4 pathway exhibits strong orientation selectivity for edge extraction. Integrating
these complementary visual signals in the V4 region can substantially improve target discrimination.
Motivated by these findings, we propose a dual-backbone network (BDNet) to enhance feature
extraction for small objects. BDNet adopts a parallel architecture to capture fine-grained features
from color and edge cues. Specifically, the color-extraction backbone simulates the color-opponent
mechanism in LGN/V1 via a Color Antagonism Module (CAM) to amplify color differences, and further
mimics the chromatic processing hierarchy in V2 using a Visual Cortex Hue Enhancement Module (VCHM)
to enrich hue representations. Together, these two modules alleviate low color contrast. The
edge-extraction backbone simulates the orientation selectivity of receptive fields in V1 through an
Orientation Selective Module (OrSM) to select and enhance salient edges, thereby reducing edge
blurring from fragmented edge responses. Finally, the two feature types are fused via a Feature
Fusion Module (FFM) that emulates integration in V4, yielding a comprehensive feature
representation. Experiments demonstrate that BDNet outperforms state-of-the-art methods on the
VisDrone2019, NWPU VHR-10, and AI-TODv2 datasets, providing a bio-inspired solution for small-object
detection in remote sensing images.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/remote-sensing-object-detection|Remote Sensing Object Detection]]

## Source note

- [[sources/3007 - BDNet - Bio-Inspired Dual-Backbone Small Object Detection Network]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guan, Wenchao, Lin, Chuan, Huang, Sihan, Wang, Xiongzhen, Pang, Xintao

