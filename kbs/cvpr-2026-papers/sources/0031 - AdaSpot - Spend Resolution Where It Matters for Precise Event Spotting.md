---
doc_type: source
venue: CVPR 2026
paper_index: 31
---

# 0031. AdaSpot: Spend Resolution Where It Matters for Precise Event Spotting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xarles_AdaSpot_Spend_Resolution_Where_It_Matters_for_Precise_Event_Spotting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xarles_AdaSpot_Spend_Resolution_Where_It_Matters_for_Precise_Event_Spotting_CVPR_2026_paper.pdf
- Authors: Xarles, Artur, Escalera, Sergio, Moeslund, Thomas B., Clapés, Albert
- Local PDF: not downloaded

## Linked summary

- [[summaries/0031 - AdaSpot - Spend Resolution Where It Matters for Precise Event Spotting]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]

## Abstract

Precise Event Spotting aims to localize fast-paced actions or events in videos with high temporal
precision, a key task for applications in sports analytics, robotics, and autonomous systems.
Existing methods typically process all frames uniformly, overlooking the inherent spatio-temporal
redundancy in video data. This leads to redundant computation on non-informative regions while
limiting overall efficiency. To remain tractable, they often spatially downsample inputs, losing
fine-grained details crucial for precise localization. To address these limitations, we propose
AdaSpot, a simple yet effective framework that processes low-resolution videos to extract global
task-relevant features while adaptively selecting the most informative region-of-interest in each
frame for high-resolution processing. The selection is performed via an unsupervised, task-aware
strategy that maintains spatio-temporal consistency across frames and avoids the training
instability of learnable alternatives. This design preserves essential fine-grained visual cues with
a marginal computational overhead compared to low-resolution-only baselines, while remaining far
more efficient than uniform high-resolution processing. Experiments on standard PES benchmarks
demonstrate that AdaSpot achieves state-of-the-art performance under strict evaluation metrics
(e.g., +3.96 and +2.26 mAP@0 frames on Tennis and FineDiving), while also maintaining strong results
under looser metrics. Code is available at: https://github.com/arturxe2/AdaSpot

