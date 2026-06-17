---
doc_type: short
full_text: sources/0381 - Explicit Memory through Online 3D Gaussian Splatting Improves Class-Agnostic Video Segmentation.md
---

# 0381. Explicit Memory through Online 3D Gaussian Splatting Improves Class-Agnostic Video Segmentation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Explicit Memory through Online 3D Gaussian Splatting Improves Class-Agnostic Video Segmentation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.23521v1
- PDF: https://arxiv.org/pdf/2510.23521v1

## Abstract-backed summary

Remembering where object segments were predicted in the past is useful for improving the accuracy
and consistency of class-agnostic video segmentation algorithms. Existing video segmentation
algorithms typically use either no object-level memory (e.g. FastSAM) or they use implicit memories
in the form of recurrent neural network features (e.g. SAM2). In this paper, we augment both types
of segmentation models using an explicit 3D memory and show that the resulting models have more
accurate and consistent predictions. For this, we develop an online 3D Gaussian Splatting (3DGS)
technique to store predicted object-level segments generated throughout the duration of a video.
Based on this 3DGS representation, a set of fusion techniques are developed, named FastSAM-Splat and
SAM2-Splat, that use the explicit 3DGS memory to improve their respective foundation models'
predictions. Ablation experiments are used to validate the proposed techniques' design and
hyperparameter settings. Results from both real-world and simulated benchmarking experiments show
that models which use explicit 3D memories result in more accurate and consistent predictions than
those which use no memory or only implicit neural network memories. Project Page:
https://topipari.com/projects/FastSAM-Splat/

## Key concepts

- [[concepts/agnostic-manipulation|Agnostic Manipulation]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/neural-network|Neural Network]]

## Source note

- [[sources/0381 - Explicit Memory through Online 3D Gaussian Splatting Improves Class-Agnostic Video Segmentation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Anthony Opipari, Aravindhan K Krishnan, Shreekant Gayaka, Min Sun, Cheng-Hao Kuo, Arnie Sen, Odest Chadwicke Jenkins

