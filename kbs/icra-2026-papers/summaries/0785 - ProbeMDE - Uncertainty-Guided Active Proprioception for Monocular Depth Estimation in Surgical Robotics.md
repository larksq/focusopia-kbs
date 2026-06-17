---
doc_type: short
full_text: sources/0785 - ProbeMDE - Uncertainty-Guided Active Proprioception for Monocular Depth Estimation in Surgical Robotics.md
---

# 0785. ProbeMDE: Uncertainty-Guided Active Proprioception for Monocular Depth Estimation in Surgical Robotics

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ProbeMDE: Uncertainty-Guided Active Proprioception for Monocular Depth Estimation in Surgical Robotics
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.11773v4
- PDF: https://arxiv.org/pdf/2512.11773v4

## Abstract-backed summary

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

## Key concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/address-this|Address This]]
- [[concepts/environments-such|Environments Such]]
- [[concepts/that-combines|That Combines]]

## Source note

- [[sources/0785 - ProbeMDE - Uncertainty-Guided Active Proprioception for Monocular Depth Estimation in Surgical Robotics]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Britton Jordan, Jordan Thompson, Jesse F. d'Almeida, Hao Li, Nithesh Kumar, Susheela Sharma Stern, James Ferguson, Ipek Oguz, Robert J. Webster, Daniel Brown, Alan Kuntz

