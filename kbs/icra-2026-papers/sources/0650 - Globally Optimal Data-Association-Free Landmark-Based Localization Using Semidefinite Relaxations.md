---
doc_type: source
venue: ICRA 2026
paper_index: 650
---

# 0650. Globally Optimal Data-Association-Free Landmark-Based Localization Using Semidefinite Relaxations

## Provenance

- arXiv: http://arxiv.org/abs/2504.08547v2
- PDF: https://arxiv.org/pdf/2504.08547v2
- Authors: Vassili Korotkine, Mitchell Cohen, James Richard Forbes
- Local PDF: not downloaded

## Linked summary

- [[summaries/0650 - Globally Optimal Data-Association-Free Landmark-Based Localization Using Semidefinite Relaxations]]

## Concepts

- [[concepts/collision-free|Collision Free]]
- [[concepts/does-not|Does Not]]
- [[concepts/localization-mapping|Localization Mapping]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]

## Abstract

This paper proposes a semidefinite relaxation for landmark-based localization with unknown data
associations in planar environments. The proposed method simultaneously solves for the optimal robot
states and data associations in a globally optimal fashion. Relative position measurements to known
landmarks are used, but the data association is unknown in tha tthe robot does not know which
landmark each measurement is generated from. The relaxation is shown to be tight in a majority of
cases for moderate noise levels. The proposed algorithm is compared to local Gauss-Newton baselines
initialized at the dead-reckoned trajectory, and is shown to significantly improve convergence to
the problem's global optimum in simulation and experiment. Accompanying software and supplementary
material may be found at https://github.com/decargroup/certifiable_uda_loc .

