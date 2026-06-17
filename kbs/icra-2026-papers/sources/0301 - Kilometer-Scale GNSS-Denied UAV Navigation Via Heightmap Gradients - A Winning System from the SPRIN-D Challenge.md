---
doc_type: source
venue: ICRA 2026
paper_index: 301
---

# 0301. Kilometer-Scale GNSS-Denied UAV Navigation Via Heightmap Gradients: A Winning System from the SPRIN-D Challenge

## Provenance

- arXiv: http://arxiv.org/abs/2510.01348v2
- PDF: https://arxiv.org/pdf/2510.01348v2
- Authors: Michal Werner, David Čapek, Tomáš Musil, Ondřej Franěk, Tomáš Báča, Martin Saska
- Local PDF: not downloaded

## Linked summary

- [[summaries/0301 - Kilometer-Scale GNSS-Denied UAV Navigation Via Heightmap Gradients - A Winning System from the SPRIN-D Challenge]]

## Concepts

- [[concepts/aerial-vehicles|Aerial Vehicles]]
- [[concepts/aerial-vehicles-uavs|Aerial Vehicles Uavs]]
- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/central-challenge|Central Challenge]]

## Abstract

Reliable long-range flight of unmanned aerial vehicles (UAVs) in GNSS-denied environments is
challenging: integrating odometry leads to drift, loop closures are unavailable in previously unseen
areas and embedded platforms provide limited computational power. We present a fully onboard UAV
system developed for the SPRIN-D Funke Fully Autonomous Flight Challenge, which required 9 km
long-range waypoint navigation below 25 m AGL (Above Ground Level) without GNSS or prior dense
mapping. The system integrates perception, mapping, planning, and control with a lightweight
drift-correction method that matches LiDAR-derived local heightmaps to a prior geo-data heightmap
via gradient-template matching and fuses the evidence with odometry in a clustered particle filter.
Deployed during the competition, the system executed kilometer-scale flights across urban, forest,
and open-field terrain and reduced drift substantially relative to raw odometry, while running in
real time on CPU-only hardware. We describe the system architecture, the localization pipeline, and
the competition evaluation, and we report practical insights from field deployment that inform the
design of GNSS-denied UAV autonomy.

