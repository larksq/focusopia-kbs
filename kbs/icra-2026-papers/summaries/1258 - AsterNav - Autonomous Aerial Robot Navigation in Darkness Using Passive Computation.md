---
doc_type: short
full_text: sources/1258 - AsterNav - Autonomous Aerial Robot Navigation in Darkness Using Passive Computation.md
---

# 1258. AsterNav: Autonomous Aerial Robot Navigation in Darkness Using Passive Computation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** AsterNav: Autonomous Aerial Robot Navigation in Darkness Using Passive Computation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.17550v2
- PDF: https://arxiv.org/pdf/2601.17550v2

## Abstract-backed summary

Autonomous aerial navigation in absolute darkness is crucial for post-disaster search and rescue
operations, which often occur from disaster-zone power outages. Yet, due to resource constraints,
tiny aerial robots, perfectly suited for these operations, are unable to navigate in the darkness to
find survivors safely. In this paper, we present an autonomous aerial robot for navigation in the
dark by combining an Infra-Red (IR) monocular camera with a large-aperture coded lens and structured
light without external infrastructure like GPS or motion-capture. Our approach obtains
depth-dependent defocus cues (each structured light point appears as a pattern that is depth
dependent), which acts as a strong prior for our AsterNet deep depth estimation model. The model is
trained in simulation by generating data using a simple optical model and transfers directly to the
real world without any fine-tuning or retraining. AsterNet runs onboard the robot at 20 Hz on an
NVIDIA Jetson Orin$^\text{TM}$ Nano. Furthermore, our network is robust to changes in the structured
light pattern and relative placement of the pattern emitter and IR camera, leading to simplified and
cost-effective construction. We successfully evaluate and demonstrate our proposed depth navigation
approach AsterNav using depth from AsterNet in many real-world experiments using only onboard
sensing and computation, including dark matte obstacles and thin ropes (diameter 6.25mm), achieving
an overall success rate of 95.5% with unknown object shapes, locations and materials. To the best of
our knowledge, this is the first work on monocular, structured-light-based quadrotor navigation in
absolute darkness.

## Key concepts

- [[concepts/aerial-robot|Aerial Robot]]
- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/crucial-autonomous|Crucial Autonomous]]
- [[concepts/robot-navigation|Robot Navigation]]

## Source note

- [[sources/1258 - AsterNav - Autonomous Aerial Robot Navigation in Darkness Using Passive Computation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Deepak Singh, Shreyas Khobragade, Nitin J. Sanket

