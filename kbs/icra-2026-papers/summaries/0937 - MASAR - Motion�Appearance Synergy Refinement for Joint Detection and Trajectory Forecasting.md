---
doc_type: short
full_text: sources/0937 - MASAR - Motion�Appearance Synergy Refinement for Joint Detection and Trajectory Forecasting.md
---

# 0937. MASAR: Motion�Appearance Synergy Refinement for Joint Detection and Trajectory Forecasting

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MASAR: Motion�Appearance Synergy Refinement for Joint Detection and Trajectory Forecasting
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.13003v1
- PDF: https://arxiv.org/pdf/2602.13003v1

## Abstract-backed summary

Classical autonomous driving systems connect perception and prediction modules via hand-crafted
bounding-box interfaces, limiting information flow and propagating errors to downstream tasks.
Recent research aims to develop end-to-end models that jointly address perception and prediction;
however, they often fail to fully exploit the synergy between appearance and motion cues, relying
mainly on short-term visual features. We follow the idea of "looking backward to look forward", and
propose MASAR, a novel fully differentiable framework for joint 3D detection and trajectory
forecasting compatible with any transformer-based 3D detector. MASAR employs an object-centric
spatio-temporal mechanism that jointly encodes appearance and motion features. By predicting past
trajectories and refining them using guidance from appearance cues, MASAR captures long-term
temporal dependencies that enhance future trajectory forecasting. Experiments conducted on the
nuScenes dataset demonstrate MASAR's effectiveness, showing improvements of over 20% in minADE and
minFDE while maintaining robust detection performance. Code and models are available at
https://github.com/aminmed/MASAR.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/downstream-tasks|Downstream Tasks]]
- [[concepts/long-term|Long Term]]

## Source note

- [[sources/0937 - MASAR - Motion�Appearance Synergy Refinement for Joint Detection and Trajectory Forecasting]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Mohammed Amine Bencheikh Lehocine, Julian Schmidt, Frank Moosmann, Dikshant Gupta, Fabian Flohr

