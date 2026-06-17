---
doc_type: short
full_text: sources/0512 - Leveraging Multispectral Sensors for Color Correction in Mobile Cameras.md
---

# 0512. Leveraging Multispectral Sensors for Color Correction in Mobile Cameras

**Source type:** CVPR 2026 accepted paper
**Paper title:** Leveraging Multispectral Sensors for Color Correction in Mobile Cameras
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cogo_Leveraging_Multispectral_Sensors_for_Color_Correction_in_Mobile_Cameras_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cogo_Leveraging_Multispectral_Sensors_for_Color_Correction_in_Mobile_Cameras_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in snapshot multispectral (MS) imaging have enabled compact, low-cost spectral
sensors for consumer and mobile devices. By capturing richer spectral information than conventional
RGB sensors, these systems can enhance key imaging tasks, including color correction. However, most
existing methods treat the color correction pipeline in separate stages, often discarding MS data
early in the process. We propose a unified, learning-based framework that performs end-to-end color
correction and jointly leverages data from a high-resolution RGB sensor and an auxiliary
low-resolution MS sensor. Our approach integrates the full pipeline within a single model, producing
coherent and color-accurate outputs. We demonstrate the flexibility and generality of our framework
by refactoring two different state-of-the-art image-to-image architectures. To support training and
evaluation, we construct a dedicated dataset by aggregating and repurposing publicly available
spectral datasets, rendering under multiple RGB camera sensitivities. Extensive experiments show
that our approach improves color accuracy and stability, reducing error by up to 50% compared to
RGB-only and MS-driven baselines. Code, models and dataset available at:
https://lucacogo.github.io/Mobile-Spectral-CC/.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/0512 - Leveraging Multispectral Sensors for Color Correction in Mobile Cameras]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cogo, Luca, Buzzelli, Marco, Bianco, Simone, Vazquez-Corral, Javier, Schettini, Raimondo

