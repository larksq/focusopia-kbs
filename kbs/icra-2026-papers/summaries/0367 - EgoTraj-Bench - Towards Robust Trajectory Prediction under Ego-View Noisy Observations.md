---
doc_type: short
full_text: sources/0367 - EgoTraj-Bench - Towards Robust Trajectory Prediction under Ego-View Noisy Observations.md
---

# 0367. EgoTraj-Bench: Towards Robust Trajectory Prediction under Ego-View Noisy Observations

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** EgoTraj-Bench: Towards Robust Trajectory Prediction under Ego-View Noisy Observations
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.00405v2
- PDF: https://arxiv.org/pdf/2510.00405v2

## Abstract-backed summary

Reliable trajectory prediction from an ego-centric perspective is crucial for robotic navigation in
human-centric environments. However, existing methods typically assume noiseless observation
histories, failing to account for the perceptual artifacts inherent in first-person vision, such as
occlusions, ID switches, and tracking drift. This discrepancy between training assumptions and
deployment reality severely limits model robustness. To bridge this gap, we introduce EgoTraj-Bench,
built upon TBD dataset, which is the first real-world benchmark that aligns noisy, first-person
visual histories with clean, bird's-eye-view future trajectories, enabling robust learning under
realistic perceptual constraints. Building on this benchmark, we propose BiFlow, a dual-stream flow
matching model that concurrently denoises historical observations and forecasts future motion. To
better model agent intent, BiFlow incorporates our EgoAnchor mechanism, which conditions the
prediction decoder on distilled historical features via feature modulation. Extensive experiments
show that BiFlow achieves state-of-the-art performance, reducing minADE and minFDE by 10-15% on
average and demonstrating superior robustness. We anticipate that our benchmark and model will
provide a critical foundation for robust real-world ego-centric trajectory prediction. The benchmark
library is available at: https://github.com/zoeyliu1999/EgoTraj-Bench.

## Key concepts

- [[concepts/environments-however|Environments However]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/multi-view|Multi View]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/0367 - EgoTraj-Bench - Towards Robust Trajectory Prediction under Ego-View Noisy Observations]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiayi Liu, Jiaming Zhou, Ke Ye, Kun-Yu Lin, Allan Wang, Junwei Liang

