---
doc_type: short
full_text: sources/1259 - Reliable Robotic Task Execution in the Face of Anomalies.md
---

# 1259. Reliable Robotic Task Execution in the Face of Anomalies

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Reliable Robotic Task Execution in the Face of Anomalies
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.23121v1
- PDF: https://arxiv.org/pdf/2510.23121v1

## Abstract-backed summary

Learned robot policies have consistently been shown to be versatile, but they typically have no
built-in mechanism for handling the complexity of open environments, making them prone to execution
failures; this implies that deploying policies without the ability to recognise and react to
failures may lead to unreliable and unsafe robot behaviour. In this paper, we present a framework
that couples a learned policy with a method to detect visual anomalies during policy deployment and
to perform recovery behaviours when necessary, thereby aiming to prevent failures. Specifically, we
train an anomaly detection model using data collected during nominal executions of a trained policy.
This model is then integrated into the online policy execution process, so that deviations from the
nominal execution can trigger a three-level sequential recovery process that consists of (i) pausing
the execution temporarily, (ii) performing a local perturbation of the robot's state, and (iii)
resetting the robot to a safe state by sampling from a learned execution success model. We verify
our proposed method in two different scenarios: (i) a door handle reaching task with a Kinova Gen3
arm using a policy trained in simulation and transferred to the real robot, and (ii) an object
placing task with a UFactory xArm 6 using a general-purpose policy model. Our results show that
integrating policy execution with anomaly detection and recovery increases the execution success
rate in environments with various anomalies, such as trajectory deviations and adversarial human
interventions.

## Key concepts

- [[concepts/but-they|But They]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/robot-policies|Robot Policies]]
- [[concepts/robotic-applications|Robotic Applications]]

## Source note

- [[sources/1259 - Reliable Robotic Task Execution in the Face of Anomalies]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Bharath Santhanam, Alex Mitrevski, Santosh Thoduka, Sebastian Houben, Teena Hassan

