---
doc_type: short
full_text: sources/1122 - Visual Prototype Conditioned Focal Region Generation for UAV-Based Object Detection.md
---

# 1122. Visual Prototype Conditioned Focal Region Generation for UAV-Based Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Visual Prototype Conditioned Focal Region Generation for UAV-Based Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Visual_Prototype_Conditioned_Focal_Region_Generation_for_UAV-Based_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Visual_Prototype_Conditioned_Focal_Region_Generation_for_UAV-Based_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Unmanned aerial vehicle (UAV) based object detection is a critical but challenging task, when
applied in dynamically changing scenarios with limited annotated training data. Layout-to-image
generation approaches have proved effective in promoting detection accuracy by synthesizing labeled
images based on diffusion models. However, they suffer from frequently producing artifacts,
especially near layout boundaries of tiny objects, thus substantially limiting their performance. To
address these issues, we propose UAVGen, a novel layout-to-image generation framework tailored for
UAV-based object detection. Specifically, UAVGen designs a Visual Prototype Conditioned Diffusion
Model (VPC-DM) that constructs representative instances for each class and integrates them into
latent embeddings for high-fidelity object generation. Moreover, a Focal Region Enhanced Data
Pipeline (FRE-DP) is introduced to emphasize object-concentrated foreground regions in synthesis,
combined with a label refinement to correct missing, extra and misaligned generations. Extensive
experimental results demonstrate that our method significantly outperforms state-of-the-art
approaches, and consistently promotes accuracy when integrated with distinct detectors. The source
code is available at https://github.com/Sirius-Li/UAVGen.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/uav-perception|UAV Perception]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1122 - Visual Prototype Conditioned Focal Region Generation for UAV-Based Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Wenhao, Wu, Zimeng, Wu, Yu, Fu, Zehua, Chen, Jiaxin

