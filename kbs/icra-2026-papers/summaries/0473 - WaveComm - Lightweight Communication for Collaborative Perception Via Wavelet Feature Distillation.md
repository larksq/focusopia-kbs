---
doc_type: short
full_text: sources/0473 - WaveComm - Lightweight Communication for Collaborative Perception Via Wavelet Feature Distillation.md
---

# 0473. WaveComm: Lightweight Communication for Collaborative Perception Via Wavelet Feature Distillation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** WaveComm: Lightweight Communication for Collaborative Perception Via Wavelet Feature Distillation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.13365v1
- PDF: https://arxiv.org/pdf/2603.13365v1

## Abstract-backed summary

In multi-agent collaborative sensing systems, substantial communication overhead from information
exchange significantly limits scalability and real-time performance, especially in
bandwidth-constrained environments. This often results in degraded performance and reduced
reliability. To address this challenge, we propose WaveComm, a wavelet-based communication framework
that drastically reduces transmission loads while preserving sensing performance in low-bandwidth
scenarios. The core innovation of WaveComm lies in decomposing feature maps using Discrete Wavelet
Transform (DWT), transmitting only compact low-frequency components to minimize communication
overhead. High-frequency details are omitted, and their effects are reconstructed at the receiver
side using a lightweight generator. A Multi-Scale Distillation (MSD) Loss is employed to optimize
the reconstruction quality across pixel, structural, semantic, and distributional levels.
Experiments on the OPV2V and DAIR-V2X datasets for LiDAR-based and camera-based perception tasks
demonstrate that WaveComm maintains state-of-the-art performance even when the communication volume
is reduced to 86.3% and 87.0% of the original, respectively. Compared to existing approaches,
WaveComm achieves competitive improvements in both communication efficiency and perception accuracy.
Ablation studies further validate the effectiveness of its key components.

## Key concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/address-this|Address This]]
- [[concepts/constrained-environments|Constrained Environments]]
- [[concepts/multi-agent|Multi Agent]]

## Source note

- [[sources/0473 - WaveComm - Lightweight Communication for Collaborative Perception Via Wavelet Feature Distillation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Erdemt Bao, Jin Yang

