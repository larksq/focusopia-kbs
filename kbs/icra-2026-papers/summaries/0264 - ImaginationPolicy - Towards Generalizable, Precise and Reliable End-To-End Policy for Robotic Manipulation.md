---
doc_type: short
full_text: sources/0264 - ImaginationPolicy - Towards Generalizable, Precise and Reliable End-To-End Policy for Robotic Manipulation.md
---

# 0264. ImaginationPolicy: Towards Generalizable, Precise and Reliable End-To-End Policy for Robotic Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ImaginationPolicy: Towards Generalizable, Precise and Reliable End-To-End Policy for Robotic Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.20841v1
- PDF: https://arxiv.org/pdf/2509.20841v1

## Abstract-backed summary

End-to-end robot manipulation policies offer significant potential for enabling embodied agents to
understand and interact with the world. Unlike traditional modular pipelines, end-to-end learning
mitigates key limitations such as information loss between modules and feature misalignment caused
by isolated optimization targets. Despite these advantages, existing end-to-end neural networks for
robotic manipulation--including those based on large VLM/VLA models--remain insufficiently
performant for large-scale practical deployment. In this paper, we take a step towards an end-to-end
manipulation policy that is generalizable, accurate and reliable. To achieve this goal, we propose a
novel Chain of Moving Oriented Keypoints (CoMOK) formulation for robotic manipulation. Our
formulation is used as the action representation of a neural policy, which can be trained in an
end-to-end fashion. Such an action representation is general, as it extends the standard
end-effector pose action representation and supports a diverse set of manipulation tasks in a
unified manner. The oriented keypoint in our method enables natural generalization to objects with
different shapes and sizes, while achieving sub-centimeter accuracy. Moreover, our formulation can
easily handle multi-stage tasks, multi-modal robot behaviors, and deformable objects. Extensive
simulated and hardware experiments demonstrate the effectiveness of our method.

## Key concepts

- [[concepts/end-effector|End Effector]]
- [[concepts/end-end|End End]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0264 - ImaginationPolicy - Towards Generalizable, Precise and Reliable End-To-End Policy for Robotic Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Dekun Lu, Wei Gao, Kui Jia

