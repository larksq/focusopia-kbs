---
doc_type: source
venue: CVPR 2026
paper_index: 509
---

# 0509. SpiderCam: Low-Power Snapshot Depth from Differential Defocus

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ferreira_SpiderCam_Low-Power_Snapshot_Depth_from_Differential_Defocus_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ferreira_SpiderCam_Low-Power_Snapshot_Depth_from_Differential_Defocus_CVPR_2026_paper.pdf
- Authors: Ferreira, Marcos A., Li, Tianao, Mamish, John, Hester, Josiah, Sangar, Yaman, Guo, Qi, Alexander, Emma
- Local PDF: not downloaded

## Linked summary

- [[summaries/0509 - SpiderCam - Low-Power Snapshot Depth from Differential Defocus]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

We introduce SpiderCam, an FPGA-based snapshot depth-from-defocus camera which produces 480x400
sparse depth maps in real-time at 32.5 FPS over a working range of 52 cm while consuming 611 mW of
power in total. SpiderCam comprises a custom camera which simultaneously captures two differently
focused images of the same scene, processed with a SystemVerilog implementation of depth from
differential defocus (DfDD) on a low-power FPGA. To achieve state-of-the-art power consumption, we
present algorithmic improvements to DfDD that overcome challenges caused by low-power sensors, and
design a memory-local implementation for streaming depth computation on a device that is too small
to store even a single image pair. We report the first sub-Watt total power measurement for passive
FPGA-based 3D cameras in the literature.

