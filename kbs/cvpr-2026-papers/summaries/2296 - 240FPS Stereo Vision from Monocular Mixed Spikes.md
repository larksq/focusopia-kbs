---
doc_type: short
full_text: sources/2296 - 240FPS Stereo Vision from Monocular Mixed Spikes.md
---

# 2296. 240FPS Stereo Vision from Monocular Mixed Spikes

**Source type:** CVPR 2026 accepted paper
**Paper title:** 240FPS Stereo Vision from Monocular Mixed Spikes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiaokaiti_240FPS_Stereo_Vision_from_Monocular_Mixed_Spikes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiaokaiti_240FPS_Stereo_Vision_from_Monocular_Mixed_Spikes_CVPR_2026_paper.pdf

## Abstract-backed summary

Stereo vision is fundamental for enabling machines to perceive and interact with the world. While
monocular stereo methods offer hardware compactness, they struggle with generalization due to
reliance on data-driven priors. Binocular and multi-view systems improve accuracy but incur higher
hardware complexity and data inefficiency. In this paper, we introduce a monocular solution for
high-framerate stereo vision via temporal optical modulation. The modulation directs light from two
views onto a single sensor in a mixed manner, while periodically attenuating one view at 60 Hz. To
capture the temporal variations introduced by this modulation, we employ a high-speed spike camera
that records the mixed scene as temporally dense spikes. The high temporal resolution of these
spikes enables the construction of a linear system for efficient binocular video decoupling.
Consequently, we introduce a two-stage decoding methodology for achieving high-quality stereo
vision: An efficient least-squares-based baseline reconstruction followed by a deep learning
refinement module. Experimental results demonstrate that our approach achieves 240FPS binocular
video reconstruction with superior accuracy compared to monocular systems, while maintaining the
hardware compactness and data efficiency. Code is available at
https://github.com/yongqiye00/MonoSpikeStereo.

## Key concepts

- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/2296 - 240FPS Stereo Vision from Monocular Mixed Spikes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiaokaiti, Yeliduosi, Chang, Yakun, Bai, Yang, Huang, Zhaojun, Duan, Peiqi, Shi, Boxin

