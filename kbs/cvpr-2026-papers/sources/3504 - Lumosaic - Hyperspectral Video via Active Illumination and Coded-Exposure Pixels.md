---
doc_type: source
venue: CVPR 2026
paper_index: 3504
---

# 3504. Lumosaic: Hyperspectral Video via Active Illumination and Coded-Exposure Pixels

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Verma_Lumosaic_Hyperspectral_Video_via_Active_Illumination_and_Coded-Exposure_Pixels_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Verma_Lumosaic_Hyperspectral_Video_via_Active_Illumination_and_Coded-Exposure_Pixels_CVPR_2026_paper.pdf
- Authors: Verma, Dhruv, Qiu, Andrew, Rangel, Roberto, Barman, Ayandev, Yang, Hao, Hu, Chenjia, Zhang, Fengqi, Genov, Roman, Lindell, David B., Kutulakos, Kiriakos N., Mariakakis, Alex
- Local PDF: not downloaded

## Linked summary

- [[summaries/3504 - Lumosaic - Hyperspectral Video via Active Illumination and Coded-Exposure Pixels]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/hdr-imaging|HDR Imaging]]
- [[concepts/inverse-rendering|Inverse Rendering]]

## Abstract

We present Lumosaic, a compact active hyperspectral video system designed for real-time capture of
dynamic scenes. Our approach combines a programmable narrowband LED array with a
coded-exposure-pixel (CEP) camera capable of high-speed pixel-wise exposure, thereby enabling joint
encoding of scene information across space, time, and wavelength within each video frame. Unlike
passive snapshot systems that divide light across multiple spectral channels simultaneously and
assume no motion during a frame's exposure, Lumosaic actively synchronizes illumination and
sub-frame exposures to improve photon utilization and preserve spectral fidelity under motion. A
learning-based reconstruction pipeline then recovers 31-channel hyperspectral (400-700 nm) video at
30 fps and VGA resolution, producing temporally coherent and spectrally accurate reconstructions.
Experiments on synthetic benchmarks and real-world dynamic scenes demonstrate that Lumosaic
significantly improves reconstruction fidelity and temporal stability over existing snapshot
hyperspectral imaging systems, enabling robust hyperspectral video across diverse materials and
motion conditions.

