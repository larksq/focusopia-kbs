---
doc_type: source
venue: CVPR 2026
paper_index: 1138
---

# 1138. MERIT: Multi-domain Efficient RAW Image Translation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_MERIT_Multi-domain_Efficient_RAW_Image_Translation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_MERIT_Multi-domain_Efficient_RAW_Image_Translation_CVPR_2026_paper.pdf
- Authors: Huang, Wenjun, Fu, Shenghao, Jin, Yian, Ni, Yang, Cui, Ziteng, Chen, Hanning, He, Yirui, Liu, Yezi, Yun, Sanggeon, Jeong, SungHeon, Masukawa, Ryozo, Chung, William Youngwoo, Imani, Mohsen
- Local PDF: not downloaded

## Linked summary

- [[summaries/1138 - MERIT - Multi-domain Efficient RAW Image Translation]]

## Concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Abstract

RAW images captured by different camera sensors exhibit substantial domain shifts due to varying
spectral responses, noise characteristics, and tone behaviors, complicating their direct use in
downstream computer vision tasks. Prior methods address this problem by training domain-specific
RAW-to-RAW translators for each source-target pair, but such approaches do not scale to real-world
scenarios involving multiple types of commercial cameras. In this work, we introduce MERIT, the
first unified framework for multi-domain RAW image translation, which leverages a single model to
perform translations across arbitrary camera domains. To address domain-specific noise
discrepancies, we propose a sensor-aware noise modeling loss that explicitly aligns the
signal-dependent noise statistics of the generated images with those of the target domain. To
facilitate standardized evaluation, we introduce MDRAW, the first dataset tailored for multi-domain
RAW image translation, comprising both paired and unpaired RAW captures from five diverse camera
sensors across a wide range of scenes. Extensive experiments demonstrate that MERIT outperforms
prior models in both quality (+5.56 dB) and scalability (80% reduction in training iterations).

