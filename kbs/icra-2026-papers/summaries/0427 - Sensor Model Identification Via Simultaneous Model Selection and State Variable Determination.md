---
doc_type: short
full_text: sources/0427 - Sensor Model Identification Via Simultaneous Model Selection and State Variable Determination.md
---

# 0427. Sensor Model Identification Via Simultaneous Model Selection and State Variable Determination

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Sensor Model Identification Via Simultaneous Model Selection and State Variable Determination
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.11263v1
- PDF: https://arxiv.org/pdf/2506.11263v1

## Abstract-backed summary

We present a method for the unattended gray-box identification of sensor models commonly used by
localization algorithms in the field of robotics. The objective is to determine the most likely
sensor model for a time series of unknown measurement data, given an extendable catalog of
predefined sensor models. Sensor model definitions may require states for rigid-body calibrations
and dedicated reference frames to replicate a measurement based on the robot's localization state. A
health metric is introduced, which verifies the outcome of the selection process in order to detect
false positives and facilitate reliable decision-making. In a second stage, an initial guess for
identified calibration states is generated, and the necessity of sensor world reference frames is
evaluated. The identified sensor model with its parameter information is then used to parameterize
and initialize a state estimation application, thus ensuring a more accurate and robust integration
of new sensor elements. This method is helpful for inexperienced users who want to identify the
source and type of a measurement, sensor calibrations, or sensor reference frames. It will also be
important in the field of modular multi-agent scenarios and modularized robotic platforms that are
augmented by sensor modalities during runtime. Overall, this work aims to provide a simplified
integration of sensor modalities to downstream applications and circumvent common pitfalls in the
usage and development of localization approaches.

## Key concepts

- [[concepts/simultaneous-localization|Simultaneous Localization]]
- [[concepts/simultaneous-localization-mapping|Simultaneous Localization Mapping]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0427 - Sensor Model Identification Via Simultaneous Model Selection and State Variable Determination]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Christian Brommer, Alessandro Fornasier, Jan Steinbrener, Stephan Weiss

