---
doc_type: short
full_text: sources/0661 - StarIO - A Lightweight Inertial Odometry for Nonlinear Motion.md
---

# 0661. StarIO: A Lightweight Inertial Odometry for Nonlinear Motion

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** StarIO: A Lightweight Inertial Odometry for Nonlinear Motion
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2507.16121v2
- PDF: https://arxiv.org/pdf/2507.16121v2

## Abstract-backed summary

Inertial odometry (IO) directly estimates the position of a carrier from inertial sensor
measurements and serves as a core technology for the widespread deployment of consumer grade
localization systems. While existing IO methods can accurately reconstruct simple and near linear
motion trajectories, they often fail to account for drift errors caused by complex motion patterns
such as turning. This limitation significantly degrades localization accuracy and restricts the
applicability of IO systems in real world scenarios. To address these challenges, we propose a
lightweight IO framework. Specifically, inertial data is projected into a high dimensional implicit
nonlinear feature space using the Star Operation method, enabling the extraction of complex motion
features that are typically overlooked. We further introduce a collaborative attention mechanism
that jointly models global motion dynamics across both channel and temporal dimensions. In addition,
we design Multi Scale Gated Convolution Units to capture fine grained dynamic variations throughout
the motion process, thereby enhancing the model's ability to learn rich and expressive motion
representations. Extensive experiments demonstrate that our proposed method consistently outperforms
SOTA baselines across six widely used inertial datasets. Compared to baseline models on the RoNIN
dataset, it achieves reductions in ATE ranging from 2.26% to 65.78%, thereby establishing a new
benchmark in the field.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/high-dimensional|High Dimensional]]
- [[concepts/inertial-odometry|Inertial Odometry]]

## Source note

- [[sources/0661 - StarIO - A Lightweight Inertial Odometry for Nonlinear Motion]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Shanshan Zhang, Siyue Wang, Qi Zhang Liqin Wu, Tianshui Wen, Ziheng Zhou, Xuemin Hong, Lingxiang Zheng, Yu Yang

