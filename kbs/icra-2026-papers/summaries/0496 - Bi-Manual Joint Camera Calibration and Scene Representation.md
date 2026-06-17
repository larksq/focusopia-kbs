---
doc_type: short
full_text: sources/0496 - Bi-Manual Joint Camera Calibration and Scene Representation.md
---

# 0496. Bi-Manual Joint Camera Calibration and Scene Representation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Bi-Manual Joint Camera Calibration and Scene Representation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.24819v1
- PDF: https://arxiv.org/pdf/2505.24819v1

## Abstract-backed summary

Robot manipulation, especially bimanual manipulation, often requires setting up multiple cameras on
multiple robot manipulators. Before robot manipulators can generate motion or even build
representations of their environments, the cameras rigidly mounted to the robot need to be
calibrated. Camera calibration is a cumbersome process involving collecting a set of images, with
each capturing a pre-determined marker. In this work, we introduce the Bi-Manual Joint Calibration
and Representation Framework (Bi-JCR). Bi-JCR enables multiple robot manipulators, each with cameras
mounted, to circumvent taking images of calibration markers. By leveraging 3D foundation models for
dense, marker-free multi-view correspondence, Bi-JCR jointly estimates: (i) the extrinsic
transformation from each camera to its end-effector, (ii) the inter-arm relative poses between
manipulators, and (iii) a unified, scale-consistent 3D representation of the shared workspace, all
from the same captured RGB image sets. The representation, jointly constructed from images captured
by cameras on both manipulators, lives in a common coordinate frame and supports collision checking
and semantic segmentation to facilitate downstream bimanual coordination tasks. We empirically
evaluate the robustness of Bi-JCR on a variety of tabletop environments, and demonstrate its
applicability on a variety of downstream tasks.

## Key concepts

- [[concepts/downstream-tasks|Downstream Tasks]]
- [[concepts/end-effector|End Effector]]
- [[concepts/multi-view|Multi View]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/0496 - Bi-Manual Joint Camera Calibration and Scene Representation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Haozhan Tang, Tianyi Zhang, Matthew Johnson-Roberson, Weiming Zhi

