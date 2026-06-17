---
doc_type: source
venue: CVPR 2026
paper_index: 1505
---

# 1505. MUFASA: A Multi-Layer Framework for Slot Attention

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bock_MUFASA_A_Multi-Layer_Framework_for_Slot_Attention_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bock_MUFASA_A_Multi-Layer_Framework_for_Slot_Attention_CVPR_2026_paper.pdf
- Authors: Bock, Sebastian, Schüßler, Leonie, Singh, Krishnakant, Schaub-Meyer, Simone, Roth, Stefan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1505 - MUFASA - A Multi-Layer Framework for Slot Attention]]

## Concepts

- [[concepts/object-centric-learning|Object-Centric Learning]]

## Abstract

Unsupervised object-centric learning (OCL) decomposes visual scenes into distinct entities. Slot
attention is a popular approach that represents individual objects as latent vectors, called slots.
Current methods obtain these slot representations solely from the last layer of a pre-trained vision
transformer (ViT), ignoring valuable, semantically rich information encoded across the other layers.
To better utilize this latent semantic information, we introduce MUFASA, a lightweight plug-and-play
framework for slot-attention-based approaches to unsupervised object segmentation. Our model
computes slot attention across multiple feature layers of the ViT encoder, fully leveraging their
semantic richness. We propose a fusion strategy to aggregate slots obtained on multiple layers into
a unified object-centric representation. Integrating MUFASA into existing OCL methods improves their
segmentation results across multiple datasets, setting a new state of the art while simultaneously
improving training convergence with only minor inference overhead.

