---
doc_type: source
venue: CVPR 2026
paper_index: 3547
---

# 3547. RAW-Domain Degradation Models for Realistic Smartphone Super-Resolution

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mosleh_RAW-Domain_Degradation_Models_for_Realistic_Smartphone_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mosleh_RAW-Domain_Degradation_Models_for_Realistic_Smartphone_Super-Resolution_CVPR_2026_paper.pdf
- Authors: Mosleh, Ali, Ali, Faraz, Zhang, Fengjia, Tsogkas, Stavros, Lee, Junyong, Brown, Michael S., Levinshtein, Alex
- Local PDF: not downloaded

## Linked summary

- [[summaries/3547 - RAW-Domain Degradation Models for Realistic Smartphone Super-Resolution]]

## Concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Abstract

Digital zoom on smartphones relies on learning-based super-resolution (SR) models that operate on
RAW sensor images, but obtaining sensor-specific training data is challenging due to the lack of
ground-truth images. Synthetic data generation via "unprocessing" pipelines offers a potential
solution by simulating the degradations that transform high-resolution (HR) images into their
low-resolution (LR) counterparts. However, these pipelines can introduce domain gaps due to
incomplete or unrealistic degradation modeling. In this paper, we demonstrate that principled and
carefully designed degradation modeling can enhance SR performance in real-world conditions. Instead
of relying on generic priors for camera blur and noise, we model device-specific degradations
through calibration and unprocess publicly available rendered images into the RAW domain of
different smartphones. Using these image pairs, we train a single-image SR model that operates on
mosaicked RAW images and evaluate it on real data from a held-out device. Our experiments show that
accurate degradation modeling leads to noticeable improvements, with our SR model outperforming
baselines trained on large pools of arbitrarily chosen degradations.

