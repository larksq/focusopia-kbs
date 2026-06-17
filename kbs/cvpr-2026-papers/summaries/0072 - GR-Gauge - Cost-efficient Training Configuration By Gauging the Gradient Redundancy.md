---
doc_type: short
full_text: sources/0072 - GR-Gauge - Cost-efficient Training Configuration By Gauging the Gradient Redundancy.md
---

# 0072. GR-Gauge: Cost-efficient Training Configuration By Gauging the Gradient Redundancy

**Source type:** CVPR 2026 accepted paper
**Paper title:** GR-Gauge: Cost-efficient Training Configuration By Gauging the Gradient Redundancy
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_GR-Gauge_Cost-efficient_Training_Configuration_By_Gauging_the_Gradient_Redundancy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_GR-Gauge_Cost-efficient_Training_Configuration_By_Gauging_the_Gradient_Redundancy_CVPR_2026_paper.pdf

## Abstract-backed summary

The recent success of artificial intelligence motivates many non-professional users to train their
own models. Those users often resort to cloud training services, seeking to obtain a sufficiently
accurate model at a modest cost, for which properly setting up the learning rate and batch size is
crucial. While various Hyper-parameter Optimization (HPO) methods have been proposed in that regard,
they largely act based on heavy-weight validation signals, being inefficient in the overall cost. We
find that the model training process can be viewed as a two-dimensional voting process---with
gradients for different iterations and from different samples; moreover, to attain cost-efficient
training is to ensure that the gradient redundancy is within a proper range which is similar across
diverse models. Based on that insight, we further introduce GR-Gauge, a general method that gauges
the gradient redundancy to instruct HPO decisions like configuration searching and trial
termination. Extensive experiments demonstrate that GR-Gauge can help attain near-optimal accuracy
in much less time than existing methods.

## Key concepts

- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/0072 - GR-Gauge - Cost-efficient Training Configuration By Gauging the Gradient Redundancy]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Guanjie, Chen, Chen

