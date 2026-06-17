---
doc_type: short
full_text: sources/1257 - A Differentiable Distance Metric for Robotics through Generalized Alternating Projection.md
---

# 1257. A Differentiable Distance Metric for Robotics through Generalized Alternating Projection

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** A Differentiable Distance Metric for Robotics through Generalized Alternating Projection
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2507.01181v1
- PDF: https://arxiv.org/pdf/2507.01181v1

## Abstract-backed summary

In many robotics applications, it is necessary to compute not only the distance between the robot
and the environment, but also its derivative - for example, when using control barrier functions.
However, since the traditional Euclidean distance is not differentiable, there is a need for
alternative distance metrics that possess this property. Recently, a metric with guaranteed
differentiability was proposed [1]. This approach has some important drawbacks, which we address in
this paper. We provide much simpler and practical expressions for the smooth projection for general
convex polytopes. Additionally, as opposed to [1], we ensure that the distance vanishes as the
objects overlap. We show the efficacy of the approach in experimental results. Our proposed distance
metric is publicly available through the Python-based simulation package UAIBot.

## Key concepts

- [[concepts/barrier-functions|Barrier Functions]]
- [[concepts/challenge-robotics|Challenge Robotics]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]

## Source note

- [[sources/1257 - A Differentiable Distance Metric for Robotics through Generalized Alternating Projection]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Vinicius M. Gonçalves, Shiqing Wei, Eduardo Malacarne S. de Souza, Krishnamurthy Prashanth, Anthony Tzes, Farshad Khorrami

