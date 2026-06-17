---
doc_type: source
venue: ICRA 2026
paper_index: 1167
---

# 1167. Markerless Robot Detection and 6D Pose Estimation for Multi-Agent SLAM

## Provenance

- arXiv: http://arxiv.org/abs/2602.16308v1
- PDF: https://arxiv.org/pdf/2602.16308v1
- Authors: Markus Rueggeberg, Maximilian Ulmer, Maximilian Durner, Wout Boerdijk, Marcus Gerhard Mueller, Rudolph Triebel, Riccardo Giubilato
- Local PDF: not downloaded

## Linked summary

- [[summaries/1167 - Markerless Robot Detection and 6D Pose Estimation for Multi-Agent SLAM]]

## Concepts

- [[concepts/multi-agent|Multi Agent]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/pose-estimation|Pose Estimation]]

## Abstract

The capability of multi-robot SLAM approaches to merge localization history and maps from different
observers is often challenged by the difficulty in establishing data association. Loop closure
detection between perceptual inputs of different robotic agents is easily compromised in the context
of perceptual aliasing, or when perspectives differ significantly. For this reason, direct mutual
observation among robots is a powerful way to connect partial SLAM graphs, but often relies on the
presence of calibrated arrays of fiducial markers (e.g., AprilTag arrays), which severely limits the
range of observations and frequently fails under sharp lighting conditions, e.g., reflections or
overexposure. In this work, we propose a novel solution to this problem leveraging recent advances
in Deep-Learning-based 6D pose estimation. We feature markerless pose estimation as part of a
decentralized multi-robot SLAM system and demonstrate the benefit to the relative localization
accuracy among the robotic team. The solution is validated experimentally on data recorded in a test
field campaign on a planetary analogous environment.

