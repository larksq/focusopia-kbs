---
doc_type: short
full_text: sources/1016 - Look, Focus, Act - Efficient and Robust Robot Learning Via Human Gaze and Foveated Vision Transformers.md
---

# 1016. Look, Focus, Act: Efficient and Robust Robot Learning Via Human Gaze and Foveated Vision Transformers

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Look, Focus, Act: Efficient and Robust Robot Learning Via Human Gaze and Foveated Vision Transformers
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2507.15833v2
- PDF: https://arxiv.org/pdf/2507.15833v2

## Abstract-backed summary

Human vision is a highly active process driven by gaze, which directs attention to task-relevant
regions through foveation, dramatically reducing visual processing. In contrast, robot learning
systems typically rely on passive, uniform processing of raw camera images. In this work, we explore
how incorporating human-like active gaze into robotic policies can enhance efficiency and
robustness. We develop GIAVA (Gaze Integrated Active-Vision ALOHA), a robot vision system that
emulates human head and neck movement, and gaze adjustment for foveated processing. Extending the
AV-ALOHA robot platform, we introduce a framework for simultaneously collecting eye-tracking,
perspective control, and robot manipulation demonstration data from a human operator. We also
open-source a simulation benchmark and dataset for training robot policies that incorporate human
gaze. Inspired by recent work in foveated image segmentation and given the widespread use of Vision
Transformers (ViTs) in robot learning, we integrate gaze information into ViTs using a foveated
patch tokenization scheme. Compared to uniform patch tokenization, this significantly reduces the
number of tokens, and thus computation. Our results show that our method for foveated robot vision
drastically reduces computational overhead, and enhances robustness to background distractors.
Notably, on certain high-precision tasks, foveated vision also improves performance, as reflected in
higher success rates. Together, these findings suggest that human-inspired foveated visual
processing offers untapped potential and should be further considered as a useful inductive bias in
robotic vision systems. https://ian-chuang.github.io/gaze-av-aloha/

## Key concepts

- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robot-policies|Robot Policies]]

## Source note

- [[sources/1016 - Look, Focus, Act - Efficient and Robust Robot Learning Via Human Gaze and Foveated Vision Transformers]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ian Chuang, Jinyu Zou, Andrew Lee, Dechen Gao, Iman Soltani

