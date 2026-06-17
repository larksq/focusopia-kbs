---
doc_type: source
venue: CVPR 2026
paper_index: 307
---

# 0307. MOMO: Mars Orbital MOdel Foundation Model for Mars Orbital Applications

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Purohit_MOMO_Mars_Orbital_MOdel_Foundation_Model_for_Mars_Orbital_Applications_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Purohit_MOMO_Mars_Orbital_MOdel_Foundation_Model_for_Mars_Orbital_Applications_CVPR_2026_paper.pdf
- Authors: Purohit, Mirali, Gajera, Bimal, Mehta, Irish, Tokas, Bhanu, Adler, Jacob, Lu, Steven, Dickenshied, Scott, Diniega, Serina, Bue, Brian, Rebbapragada, Umaa, Kerner, Hannah
- Local PDF: not downloaded

## Linked summary

- [[summaries/0307 - MOMO - Mars Orbital MOdel Foundation Model for Mars Orbital Applications]]

## Concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

We introduce MOMO, the first multi-sensor foundation model for Mars remote sensing. MOMO uses model
merge to integrate representations learned independently from three key Martian sensors (HiRISE,
CTX, and THEMIS), spanning resolutions from 0.25 m/pixel to 100 m/pixel. Central to our method is
our novel Equal Validation Loss (EVL) strategy, which aligns checkpoints across sensors based on
validation loss similarity before fusion via task arithmetic. This ensures models are merged at
compatible convergence stages, leading to improved stability and generalization. We train MOMO on a
large-scale, high-quality corpus of 12 million samples curated from Mars orbital data and evaluate
it on 9 downstream tasks from Mars-Bench. MOMO achieves better overall performance compared to
ImageNet pre-trained, earth observation foundation model, sensor-specific pre-training, and
fully-supervised baselines. Particularly on segmentation tasks, MOMO shows consistent and
significant performance improvement. Our results demonstrate that model merging through an optimal
checkpoint selection strategy provides an effective approach for building foundation models for
multi-resolution data. The model weights, pretraining code, pretraining data, and evaluation code
are available at: github.com/kerner-lab/MOMO.

