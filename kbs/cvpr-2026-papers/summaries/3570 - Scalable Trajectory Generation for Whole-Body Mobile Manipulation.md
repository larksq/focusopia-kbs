---
doc_type: short
full_text: sources/3570 - Scalable Trajectory Generation for Whole-Body Mobile Manipulation.md
---

# 3570. Scalable Trajectory Generation for Whole-Body Mobile Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scalable Trajectory Generation for Whole-Body Mobile Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Niu_Scalable_Trajectory_Generation_for_Whole-Body_Mobile_Manipulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Niu_Scalable_Trajectory_Generation_for_Whole-Body_Mobile_Manipulation_CVPR_2026_paper.pdf

## Abstract-backed summary

Robots deployed in unstructured environments must coordinate whole-body motion---simultaneously
moving a mobile base and arm---to interact with the physical world. This coupled mobility and
dexterity yields a state space that grows combinatorially with scene and object diversity, demanding
datasets far larger than those sufficient for fixed-base manipulation. Yet existing acquisition
methods, including teleoperation and planning, are either labor-intensive or computationally
prohibitive at scale. The core bottleneck is the lack of a scalable pipeline for generating
large-scale, physically valid, coordinated trajectory data across diverse embodiments and
environments. Here we introduce AutoMoMa, a GPU-accelerated framework that unifies AKR modeling,
which consolidates base, arm, and object kinematics into a single chain, with parallelized
trajectory optimization. AutoMoMa achieves 5,000 episodes per GPU-hour (over 80x faster than
CPU-based baselines), producing a dataset of over 500k physically valid trajectories spanning 330
scenes, diverse articulated objects, and multiple robot embodiments. Prior datasets were forced to
compromise on scale, diversity, or kinematic fidelity; AutoMoMa addresses all three simultaneously.
Training downstream IL policies further reveals that even a single articulated-object task requires
tens of thousands of demonstrations for State-of-the-Art (SOTA) methods to reach 80% success,
confirming that data scarcity--not algorithmic limitations--has been the binding constraint.
AutoMoMa thus bridges high-performance planning and reliable IL-based control, providing the
infrastructure previously missing for coordinated mobile manipulation research. By making
large-scale, kinematically valid training data practical, AutoMoMa showcases generalizable
whole-body robot policies capable of operating in the diverse, unstructured settings of the real
world.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3570 - Scalable Trajectory Generation for Whole-Body Mobile Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Niu, Yida, Chang, Xinhai, Liu, Xin, Jiao, Ziyuan, Zhu, Yixin

