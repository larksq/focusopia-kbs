---
doc_type: source
venue: ICRA 2026
paper_index: 785
---

# 0785. ProbeMDE: Uncertainty-Guided Active Proprioception for Monocular Depth Estimation in Surgical Robotics

## Provenance

- arXiv: http://arxiv.org/abs/2512.11773v4
- PDF: https://arxiv.org/pdf/2512.11773v4
- Authors: Britton Jordan, Jordan Thompson, Jesse F. d'Almeida, Hao Li, Nithesh Kumar, Susheela Sharma Stern, James Ferguson, Ipek Oguz, Robert J. Webster, Daniel Brown, Alan Kuntz
- Local PDF: not downloaded

## Linked summary

- [[summaries/0785 - ProbeMDE - Uncertainty-Guided Active Proprioception for Monocular Depth Estimation in Surgical Robotics]]

## Concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/address-this|Address This]]
- [[concepts/environments-such|Environments Such]]
- [[concepts/that-combines|That Combines]]

## Abstract

Monocular depth estimation (MDE) provides a useful tool for robotic perception, but its predictions
are often uncertain and inaccurate in challenging environments such as surgical scenes where
textureless surfaces, specular reflections, and occlusions are common. To address this, we propose
ProbeMDE, a cost-aware active sensing framework that combines RGB images with sparse proprioceptive
measurements for MDE. Our approach utilizes an ensemble of MDE models to predict dense depth maps
conditioned on both RGB images and on a sparse set of known depth measurements obtained via
proprioception, where the robot has touched the environment in a known configuration. We quantify
predictive uncertainty via the ensemble's variance and measure the gradient of the uncertainty with
respect to candidate measurement locations. To prevent mode collapse while selecting maximally
informative locations to propriocept (touch), we leverage Stein Variational Gradient Descent (SVGD)
over this gradient map. We validate our method in both simulated and physical experiments on central
airway obstruction surgical phantoms. Our results demonstrate that our approach outperforms baseline
methods across standard depth estimation metrics, achieving higher accuracy while minimizing the
number of required proprioceptive measurements. Project page:
https://brittonjordan.github.io/probe_mde/

