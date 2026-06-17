---
doc_type: short
full_text: sources/2478 - XSeg - A Large-scale X-ray Contraband Segmentation Benchmark For Real-World Security Screening.md
---

# 2478. XSeg: A Large-scale X-ray Contraband Segmentation Benchmark For Real-World Security Screening

**Source type:** CVPR 2026 accepted paper
**Paper title:** XSeg: A Large-scale X-ray Contraband Segmentation Benchmark For Real-World Security Screening
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_XSeg_A_Large-scale_X-ray_Contraband_Segmentation_Benchmark_For_Real-World_Security_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_XSeg_A_Large-scale_X-ray_Contraband_Segmentation_Benchmark_For_Real-World_Security_CVPR_2026_paper.pdf

## Abstract-backed summary

X-ray contraband detection is critical for public safety. However, current methods primarily rely on
bounding box annotations, which limit model generalization and performance due to the lack of
pixel-level supervision and real-world data. To address these limitations, we introduce XSeg. To the
best of our knowledge, XSeg is the largest X-ray contraband segmentation dataset to date, including
98,644 images and 295,932 instance masks, and contains the latest 30 common contraband categories.
The images are sourced from public datasets and our synthesized data, filtered through a custom data
cleaning pipeline to remove low-quality samples. To enable accurate and efficient annotation and
reduce manual labeling effort, we propose Adaptive Point SAM (APSAM), a specialized mask annotation
model built upon the Segment Anything Model (SAM). We address SAM's poor cross-domain generalization
and limited capability in detecting stacked objects by introducing an Energy-Aware Encoder that
enhances the initialization of the mask decoder, significantly improving sensitivity to overlapping
items. Additionally, we design an Adaptive Point Generator that allows users to obtain precise mask
labels with only a single coarse point prompt. Extensive experiments on XSeg demonstrate the
superior performance of APSAM.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2478 - XSeg - A Large-scale X-ray Contraband Segmentation Benchmark For Real-World Security Screening]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Hongxia, Chen, Yixin, Wen, Jiali, Li, Litao, Liu, Qianyun, Zhang, Kaijie

