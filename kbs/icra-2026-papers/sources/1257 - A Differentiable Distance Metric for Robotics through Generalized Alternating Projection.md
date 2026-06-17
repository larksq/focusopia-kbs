---
doc_type: source
venue: ICRA 2026
paper_index: 1257
---

# 1257. A Differentiable Distance Metric for Robotics through Generalized Alternating Projection

## Provenance

- arXiv: http://arxiv.org/abs/2507.01181v1
- PDF: https://arxiv.org/pdf/2507.01181v1
- Authors: Vinicius M. Gonçalves, Shiqing Wei, Eduardo Malacarne S. de Souza, Krishnamurthy Prashanth, Anthony Tzes, Farshad Khorrami
- Local PDF: not downloaded

## Linked summary

- [[summaries/1257 - A Differentiable Distance Metric for Robotics through Generalized Alternating Projection]]

## Concepts

- [[concepts/barrier-functions|Barrier Functions]]
- [[concepts/challenge-robotics|Challenge Robotics]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]

## Abstract

In many robotics applications, it is necessary to compute not only the distance between the robot
and the environment, but also its derivative - for example, when using control barrier functions.
However, since the traditional Euclidean distance is not differentiable, there is a need for
alternative distance metrics that possess this property. Recently, a metric with guaranteed
differentiability was proposed [1]. This approach has some important drawbacks, which we address in
this paper. We provide much simpler and practical expressions for the smooth projection for general
convex polytopes. Additionally, as opposed to [1], we ensure that the distance vanishes as the
objects overlap. We show the efficacy of the approach in experimental results. Our proposed distance
metric is publicly available through the Python-based simulation package UAIBot.

