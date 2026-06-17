---
doc_type: source
venue: CVPR 2026
paper_index: 512
---

# 0512. Leveraging Multispectral Sensors for Color Correction in Mobile Cameras

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cogo_Leveraging_Multispectral_Sensors_for_Color_Correction_in_Mobile_Cameras_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cogo_Leveraging_Multispectral_Sensors_for_Color_Correction_in_Mobile_Cameras_CVPR_2026_paper.pdf
- Authors: Cogo, Luca, Buzzelli, Marco, Bianco, Simone, Vazquez-Corral, Javier, Schettini, Raimondo
- Local PDF: not downloaded

## Linked summary

- [[summaries/0512 - Leveraging Multispectral Sensors for Color Correction in Mobile Cameras]]

## Concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/remote-sensing|Remote Sensing]]

## Abstract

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

