---
doc_type: short
full_text: sources/2539 - Training-free Detection of Generated Videos via Spatial-Temporal Likelihoods.md
---

# 2539. Training-free Detection of Generated Videos via Spatial-Temporal Likelihoods

**Source type:** CVPR 2026 accepted paper
**Paper title:** Training-free Detection of Generated Videos via Spatial-Temporal Likelihoods
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hayun_Training-free_Detection_of_Generated_Videos_via_Spatial-Temporal_Likelihoods_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hayun_Training-free_Detection_of_Generated_Videos_via_Spatial-Temporal_Likelihoods_CVPR_2026_paper.pdf

## Abstract-backed summary

Following major advances in text and image generation, the video domain has surged, producing highly
realistic and controllable sequences. Along with this progress, these models also raise serious
concerns about misinformation, making reliable detection of synthetic videos increasingly crucial.
Image-based detectors are fundamentally limited because they operate per frame and ignore temporal
dynamics, while supervised video detectors generalize poorly to unseen generators, a critical
drawback given the rapid emergence of new models. These challenges motivate zero-shot approaches,
which avoid synthetic data and instead score content against real-data statistics, enabling
training-free, model-agnostic detection. We introduce STALL, a simple, training-free, theoretically
justified detector that provides likelihood-based scoring for videos, jointly modeling spatial and
temporal evidence within a probabilistic framework. We evaluate STALL on two public benchmarks and
introduce ComGenVid, a new benchmark with state-of-the-art generative models. STALL consistently
outperforms prior image- and video-based baselines. Code and data are available at:
https://omerbenhayun.github.io/stall-video.

## Key concepts

- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]

## Source note

- [[sources/2539 - Training-free Detection of Generated Videos via Spatial-Temporal Likelihoods]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ben Hayun, Omer, Betser, Roy, Levi, Meir Yossef, Kassel, Levi, Gilboa, Guy

