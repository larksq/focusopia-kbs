---
doc_type: short
full_text: sources/0860 - Towards Adaptable Humanoid Control Via Adaptive Motion Tracking.md
---

# 0860. Towards Adaptable Humanoid Control Via Adaptive Motion Tracking

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Towards Adaptable Humanoid Control Via Adaptive Motion Tracking
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.14454v1
- PDF: https://arxiv.org/pdf/2510.14454v1

## Abstract-backed summary

Humanoid robots are envisioned to adapt demonstrated motions to diverse real-world conditions while
accurately preserving motion patterns. Existing motion prior approaches enable well adaptability
with a few motions but often sacrifice imitation accuracy, whereas motion-tracking methods achieve
accurate imitation yet require many training motions and a test-time target motion to adapt. To
combine their strengths, we introduce AdaMimic, a novel motion tracking algorithm that enables
adaptable humanoid control from a single reference motion. To reduce data dependence while ensuring
adaptability, our method first creates an augmented dataset by sparsifying the single reference
motion into keyframes and applying light editing with minimal physical assumptions. A policy is then
initialized by tracking these sparse keyframes to generate dense intermediate motions, and adapters
are subsequently trained to adjust tracking speed and refine low-level actions based on the
adjustment, enabling flexible time warping that further improves imitation accuracy and
adaptability. We validate these significant improvements in our approach in both simulation and the
real-world Unitree G1 humanoid robot in multiple tasks across a wide range of adaptation conditions.
Videos and code are available at https://taohuang13.github.io/adamimic.github.io/.

## Key concepts

- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/low-level|Low Level]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/time-control|Time Control]]

## Source note

- [[sources/0860 - Towards Adaptable Humanoid Control Via Adaptive Motion Tracking]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Tao Huang, Huayi Wang, Junli Ren, Kangning Yin, Zirui Wang, Xiao Chen, Feiyu Jia, Wentao Zhang, Junfeng Long, Jingbo Wang, Jiangmiao Pang

