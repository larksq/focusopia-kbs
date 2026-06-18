# Towards Text-Mask Consistency in Medical Image Segmentation

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Towards Text-Mask Consistency in Medical Image Segmentation
- OpenReview: https://openreview.net/forum?id=riOevy2RwZ
- PDF URL: https://openreview.net/pdf/f1b045fec378e507eb73efe3388189dbf36d4e3f.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0025__riOevy2RwZ__towards-text-mask-consistency-in-medical-image-segmentation.pdf
- Local PDF status: existing (15418037 bytes)
- Venue: ICLR 2026 Poster
- Primary area: other topics in machine learning (i.e., none of the above)
- Authors: Jie Gui, HangTu, Wen Sha, Xiuquan Du
- Keywords: Medical image segmentation, Vision language models, Multimodal learning, Kolmogorov–Arnold Networks

## TLDR
No TLDR provided.

## Abstract
Vision-language models for medical image segmentation often produce masks that conflict with the accompanying text, especially under multi-site/multi-lesion descriptions. We trace this failure to two factors: (i) highly templated and repetitive clinical language causes one-to-one hard contrastive learning to yield numerous false negatives, weakening cross-modal alignment; and (ii) predominantly vision-driven, one-way cross-attention lacks a language-dominant, spatially aware pathway, hindering effective injection of textual semantics into the spatial visual domain. To this end, we propose Consistency-enhanced Two-stage Segmentation (C2Seg). In the pretraining stage, Cluster-aware Contrastive Learning uses a frozen strong baseline to construct an intra-batch text similarity matrix as soft labels, thereby alleviating false negative conflicts and producing more discriminative visual representations. In the fusion stage, we introduce a Bidirectional Complementary Attention Module, where each modality dominates attention along its own path, fostering deep interaction and structural consistency between visual and textual representations. In order to enhance the expressive power of multimodal features, we further adopt KAN-based Attention Gating. Without updating the language encoder, our approach significantly improves text-mask consistency and segmentation accuracy on four public medical imaging datasets.
