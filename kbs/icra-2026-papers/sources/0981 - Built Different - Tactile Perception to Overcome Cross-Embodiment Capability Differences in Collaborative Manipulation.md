---
doc_type: source
venue: ICRA 2026
paper_index: 981
---

# 0981. Built Different: Tactile Perception to Overcome Cross-Embodiment Capability Differences in Collaborative Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2409.14896v2
- PDF: https://arxiv.org/pdf/2409.14896v2
- Authors: William van den Bogert, Madhavan Iyengar, Nima Fazeli
- Local PDF: not downloaded

## Linked summary

- [[summaries/0981 - Built Different - Tactile Perception to Overcome Cross-Embodiment Capability Differences in Collaborative Manipulation]]

## Concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/cross-embodiment|Cross Embodiment]]

## Abstract

Tactile sensing is a widely-studied means of implicit communication between robot and human. In this
paper, we investigate how tactile sensing can help bridge differences between robotic embodiments in
the context of collaborative manipulation. For a robot, learning and executing force-rich
collaboration require compliance to human interaction. While compliance is often achieved with
admittance control, many commercial robots lack the joint torque monitoring needed for such control.
To address this challenge, we present an approach that uses tactile sensors and behavior cloning to
transfer policies from robots with these capabilities to those without. We train a single policy
that demonstrates positive transfer across embodiments, including robots without torque sensing. We
demonstrate this positive transfer on four different tactile-enabled embodiments using the same
policy trained on force-controlled robot data. Across multiple proposed metrics, the best
performance came from a decomposed tactile shear-field representation combined with a pre-trained
encoder, which improved success rates over alternative representations.

