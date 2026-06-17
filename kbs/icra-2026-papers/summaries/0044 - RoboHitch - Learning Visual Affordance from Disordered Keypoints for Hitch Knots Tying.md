---
doc_type: short
full_text: sources/0044 - RoboHitch - Learning Visual Affordance from Disordered Keypoints for Hitch Knots Tying.md
---

# 0044. RoboHitch: Learning Visual Affordance from Disordered Keypoints for Hitch Knots Tying

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** RoboHitch: Learning Visual Affordance from Disordered Keypoints for Hitch Knots Tying
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.24394v1
- PDF: https://arxiv.org/pdf/2605.24394v1

## Abstract-backed summary

Robotic manipulation of deformable linear objects (DLOs) presents significant challenges due to
complex dynamics and frequent self-occlusions. Existing robotic knot tying methods typically rely on
precise topological state tracking with ordered keypoints and explicit edge connectivity. This
reliance makes them prone to failures due to tracking drift and topology mismatch caused by repeated
bending and crossings during knot formation.To address these limitations, we introduce RoboHitch, a
novel framework that learns to perform hitch knot tying from human demonstrations using only
disordered 3D keypoints and RGB images. This eliminates the need for explicit topological order,
allowing for more flexible manipulation. Our method employs a dynamic Graph Autoencoder to extract
geometric features from untracked keypoints, complemented by a Convolutional Autoencoder that
captures essential visual context. A bidirectional cross-attention mechanism then fuses these
modalities to jointly predict pick and place affordances, facilitating implicit reasoning about the
rope's state and enabling knot tying under occlusion.Real-world experiments demonstrate the
effectiveness and generalizability of our approach, successfully completing hitch knots in scenarios
with self-occlusions.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/complex-dynamics|Complex Dynamics]]
- [[concepts/presents-significant|Presents Significant]]
- [[concepts/presents-significant-challenges|Presents Significant Challenges]]

## Source note

- [[sources/0044 - RoboHitch - Learning Visual Affordance from Disordered Keypoints for Hitch Knots Tying]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiahui Zuo, Boyang Zhang, Fumin Zhang

