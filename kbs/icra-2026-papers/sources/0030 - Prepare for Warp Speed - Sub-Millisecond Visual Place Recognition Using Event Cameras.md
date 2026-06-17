---
doc_type: source
venue: ICRA 2026
paper_index: 30
---

# 0030. Prepare for Warp Speed: Sub-Millisecond Visual Place Recognition Using Event Cameras

## Provenance

- arXiv: http://arxiv.org/abs/2509.24094v1
- PDF: https://arxiv.org/pdf/2509.24094v1
- Authors: Vignesh Ramanathan, Michael Milford, Tobias Fischer
- Local PDF: not downloaded

## Linked summary

- [[summaries/0030 - Prepare for Warp Speed - Sub-Millisecond Visual Place Recognition Using Event Cameras]]

## Concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]

## Abstract

Visual Place Recognition (VPR) enables systems to identify previously visited locations within a
map, a fundamental task for autonomous navigation. Prior works have developed VPR solutions using
event cameras, which asynchronously measure per-pixel brightness changes with microsecond temporal
resolution. However, these approaches rely on dense representations of the inherently sparse camera
output and require tens to hundreds of milliseconds of event data to predict a place. Here, we break
this paradigm with Flash, a lightweight VPR system that predicts places using sub-millisecond slices
of event data. Our method is based on the observation that active pixel locations provide strong
discriminative features for VPR. Flash encodes these active pixel locations using efficient binary
frames and computes similarities via fast bitwise operations, which are then normalized based on the
relative event activity in the query and reference frames. Flash improves Recall@1 for
sub-millisecond VPR over existing baselines by 11.33x on the indoor QCR-Event-Dataset and 5.92x on
the 8 km Brisbane-Event-VPR dataset. Moreover, our approach reduces the duration for which the robot
must operate without awareness of its position, as evidenced by a localization latency metric we
term Time to Correct Match (TCM). To the best of our knowledge, this is the first work to
demonstrate sub-millisecond VPR using event cameras.

