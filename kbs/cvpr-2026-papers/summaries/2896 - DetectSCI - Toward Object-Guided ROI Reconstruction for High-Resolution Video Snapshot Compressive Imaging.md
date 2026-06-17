---
doc_type: short
full_text: sources/2896 - DetectSCI - Toward Object-Guided ROI Reconstruction for High-Resolution Video Snapshot Compressive Imaging.md
---

# 2896. DetectSCI: Toward Object-Guided ROI Reconstruction for High-Resolution Video Snapshot Compressive Imaging

**Source type:** CVPR 2026 accepted paper
**Paper title:** DetectSCI: Toward Object-Guided ROI Reconstruction for High-Resolution Video Snapshot Compressive Imaging
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_DetectSCI_Toward_Object-Guided_ROI_Reconstruction_for_High-Resolution_Video_Snapshot_Compressive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_DetectSCI_Toward_Object-Guided_ROI_Reconstruction_for_High-Resolution_Video_Snapshot_Compressive_CVPR_2026_paper.pdf

## Abstract-backed summary

Video snapshot compressive imaging (SCI) offers a promising alternative to high-speed cameras by
encoding multiple frames into a single 2D measurement. However, SCI requires algorithms to
reconstruct the high-speed video, and as resolution increases, reconstruction becomes
computationally expensive and memory-intensive. Much of the resource is wasted on recovering large
background regions that contain little useful information, highlighting the need for selective,
object-driven reconstruction. Existing object detectors struggle to perform accurately on SCI
measurements due to the spatial-temporal aliasing introduced by coded exposure. To address this
challenge, we propose DetectSCI, the first framework enabling object-guided region-of-interest (ROI)
reconstruction for high-resolution SCI. The inside detector comprises two key components: an encoder
built from weight-sharing Mamba-Implicit Modules (MIM) for progressive feature refinement, and a
Frequency Mamba (FM) module dedicated to frequency-aware query selection. MIM enhances features via
multi-scale dilated convolutions and implicit representations, while FM restores discriminative
details by decomposing and reweighting frequency bands. Experiments on the SportsMOT dataset show
that DetectSCI achieves 80.9 Average Precision (AP), surpassing the best CNN-based detector by at
least 2.8 AP and the best Transformer-based detector by at least 4.1 AP, while maintaining
comparable efficiency. Code will be released.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/fmri-decoding|fMRI Decoding]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/2896 - DetectSCI - Toward Object-Guided ROI Reconstruction for High-Resolution Video Snapshot Compressive Imaging]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Xingjian, Wang, Lishun, Wang, Ping, Yuan, Xin

