---
doc_type: short
full_text: sources/0114 - ForecastOcc - Vision-Based Semantic Occupancy Forecasting.md
---

# 0114. ForecastOcc: Vision-Based Semantic Occupancy Forecasting

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ForecastOcc: Vision-Based Semantic Occupancy Forecasting
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.08006v1
- PDF: https://arxiv.org/pdf/2602.08006v1

## Abstract-backed summary

Autonomous driving requires forecasting both geometry and semantics over time to effectively reason
about future environment states. Existing vision-based occupancy forecasting methods focus on
motion-related categories such as static and dynamic objects, while semantic information remains
largely absent. Recent semantic occupancy forecasting approaches address this gap but rely on past
occupancy predictions obtained from separate networks. This makes current methods sensitive to error
accumulation and prevents learning spatio-temporal features directly from images. In this work, we
present ForecastOcc, the first framework for vision-based semantic occupancy forecasting that
jointly predicts future occupancy states and semantic categories. Our framework yields semantic
occupancy forecasts for multiple horizons directly from past camera images, without relying on
externally estimated maps. We evaluate ForecastOcc in two complementary settings: multi-view
forecasting on the Occ3D-nuScenes dataset and monocular forecasting on SemanticKITTI, where we
establish the first benchmark for this task. We introduce the first baselines by adapting two 2D
forecasting modules within our framework. Importantly, we propose a novel architecture that
incorporates a temporal cross-attention forecasting module, a 2D-to-3D view transformer, a 3D
encoder for occupancy prediction, and a semantic occupancy head for voxel-level forecasts across
multiple horizons. Extensive experiments on both datasets show that ForecastOcc consistently
outperforms baselines, yielding semantically rich, future-aware predictions that capture scene
dynamics and semantics critical for autonomous driving.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/multi-view|Multi View]]
- [[concepts/semantic-information|Semantic Information]]

## Source note

- [[sources/0114 - ForecastOcc - Vision-Based Semantic Occupancy Forecasting]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Riya Mohan, Juana Valeria Hurtado, Rohit Mohan, Abhinav Valada

