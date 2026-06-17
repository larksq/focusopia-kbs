---
doc_type: short
full_text: sources/0235 - DD-MDN - Human Trajectory Forecasting with Diffusion-Based Dual Mixture Density Networks and Uncertainty Self-Calibration.md
---

# 0235. DD-MDN: Human Trajectory Forecasting with Diffusion-Based Dual Mixture Density Networks and Uncertainty Self-Calibration

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DD-MDN: Human Trajectory Forecasting with Diffusion-Based Dual Mixture Density Networks and Uncertainty Self-Calibration
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.11214v1
- PDF: https://arxiv.org/pdf/2602.11214v1

## Abstract-backed summary

Human Trajectory Forecasting (HTF) predicts future human movements from past trajectories and
environmental context, with applications in Autonomous Driving, Smart Surveillance, and Human-Robot
Interaction. While prior work has focused on accuracy, social interaction modeling, and diversity,
little attention has been paid to uncertainty modeling, calibration, and forecasts from short
observation periods, which are crucial for downstream tasks such as path planning and collision
avoidance. We propose DD-MDN, an end-to-end probabilistic HTF model that combines high positional
accuracy, calibrated uncertainty, and robustness to short observations. Using a few-shot denoising
diffusion backbone and a dual mixture density network, our method learns self-calibrated residence
areas and probability-ranked anchor paths, from which diverse trajectory hypotheses are derived,
without predefined anchors or endpoints. Experiments on the ETH/UCY, SDD, inD, and IMPTC datasets
demonstrate state-of-the-art accuracy, robustness at short observation intervals, and reliable
uncertainty modeling. The code is available at: https://github.com/kav-institute/ddmdn.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/downstream-tasks|Downstream Tasks]]
- [[concepts/prior-work-has|Prior Work Has]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/0235 - DD-MDN - Human Trajectory Forecasting with Diffusion-Based Dual Mixture Density Networks and Uncertainty Self-Calibration]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Manuel Hetzel, Kerim Turacan, Hannes Reichert, Konrad Doll, Bernhard Sick

