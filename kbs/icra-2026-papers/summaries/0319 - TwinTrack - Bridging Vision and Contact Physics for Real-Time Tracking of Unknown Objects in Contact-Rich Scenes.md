---
doc_type: short
full_text: sources/0319 - TwinTrack - Bridging Vision and Contact Physics for Real-Time Tracking of Unknown Objects in Contact-Rich Scenes.md
---

# 0319. TwinTrack: Bridging Vision and Contact Physics for Real-Time Tracking of Unknown Objects in Contact-Rich Scenes

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** TwinTrack: Bridging Vision and Contact Physics for Real-Time Tracking of Unknown Objects in Contact-Rich Scenes
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.22882v2
- PDF: https://arxiv.org/pdf/2505.22882v2

## Abstract-backed summary

Real-time tracking of previously unseen, highly dynamic objects in contact-rich scenes, such as
during dexterous in-hand manipulation, remains a major challenge. Pure vision-based approaches often
fail under heavy occlusions due to frequent contact interactions and motion blur caused by abrupt
impacts. We propose Twintrack, a physics-aware perception system that enables robust, real-time
6-DoF pose tracking of unknown dynamic objects in contact-rich scenes by leveraging contact physics
cues. At its core, Twintrack integrates Real2Sim and Sim2Real. Real2Sim combines vision and contact
physics to jointly estimate object geometry and physical properties: an initial reconstruction is
obtained from vision, then refined by learning a geometry residual and simultaneously estimating
physical parameters (e.g., mass, inertia, and friction) based on contact dynamics consistency.
Sim2Real achieves robust pose estimation by adaptively fusing a visual tracker with predictions from
the updated contact dynamics. Twintrack is implemented on a GPU-accelerated, customized MJX engine
to guarantee real-time performance. We evaluate our method on two contact-rich scenarios: object
falling with environmental contacts and multi-fingered in-hand manipulation. Results show that,
compared to baselines, Twintrack delivers significantly more robust, accurate, and real-time
tracking in these challenging settings, with tracking speeds above 20 Hz. Project page:
https://irislab.tech/TwinTrack-webpage/

## Key concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/contact-rich-tasks|Contact Rich Tasks]]

## Source note

- [[sources/0319 - TwinTrack - Bridging Vision and Contact Physics for Real-Time Tracking of Unknown Objects in Contact-Rich Scenes]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Wen Yang, Zhixian Xie, Yiting Wang, Abhijit Tadepalli, Heni Ben Amor, Shan Lin, Wanxin Jin

